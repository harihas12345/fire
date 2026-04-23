#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { FireAdjusterStack } from '../lib/fire-adjuster-stack';

const app = new cdk.App();
new FireAdjusterStack(app, 'FireAdjusterStack', {
    description: 'FireGuard - Insurance Adjuster API with DynamoDB',
});
