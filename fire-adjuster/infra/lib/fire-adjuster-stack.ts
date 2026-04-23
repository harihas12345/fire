import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import { Construct } from 'constructs';
import * as path from 'path';

export class FireAdjusterStack extends cdk.Stack {
    constructor(scope: Construct, id: string, props?: cdk.StackProps) {
        super(scope, id, props);

        // DynamoDB table for adjusters
        const adjustersTable = new dynamodb.Table(this, 'AdjustersTable', {
            tableName: 'FireGuard-Adjusters',
            partitionKey: { name: 'adjusterId', type: dynamodb.AttributeType.STRING },
            billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
            removalPolicy: cdk.RemovalPolicy.DESTROY,
        });

        // Lambda function to serve adjusters
        const adjustersLambda = new lambda.Function(this, 'AdjustersFunction', {
            runtime: lambda.Runtime.NODEJS_20_X,
            handler: 'index.handler',
            code: lambda.Code.fromAsset(path.join(__dirname, '..', 'lambda')),
            environment: {
                TABLE_NAME: adjustersTable.tableName,
            },
            timeout: cdk.Duration.seconds(10),
        });

        // Grant Lambda read access to the table
        adjustersTable.grantReadData(adjustersLambda);

        // API Gateway
        const api = new apigateway.RestApi(this, 'AdjustersApi', {
            restApiName: 'FireGuard Adjusters API',
            defaultCorsPreflightOptions: {
                allowOrigins: apigateway.Cors.ALL_ORIGINS,
                allowMethods: ['GET', 'OPTIONS'],
                allowHeaders: ['Content-Type'],
            },
        });

        const adjustersResource = api.root.addResource('adjusters');
        adjustersResource.addMethod('GET', new apigateway.LambdaIntegration(adjustersLambda));

        // Outputs
        new cdk.CfnOutput(this, 'ApiUrl', {
            value: api.url,
            description: 'API Gateway URL',
        });

        new cdk.CfnOutput(this, 'TableName', {
            value: adjustersTable.tableName,
            description: 'DynamoDB Table Name',
        });
    }
}
