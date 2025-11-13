#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack111320251136 } from '../lib/cdk-app-stack';

const app = new cdk.App();
new ProductApiStack111320251136(app, 'ProductApiStack111320251136', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
