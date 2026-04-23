import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand } from '@aws-sdk/lib-dynamodb';

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    const headers = {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,OPTIONS',
    };

    try {
        const result = await docClient.send(
            new ScanCommand({ TableName: process.env.TABLE_NAME })
        );

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify(result.Items || []),
        };
    } catch (error) {
        console.error('Error fetching adjusters:', error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: 'Failed to fetch adjusters' }),
        };
    }
};
