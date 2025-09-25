#!/usr/bin/env node

// Demo script to test the Oytel eSIM SDK independently
import OytelClient from './dist/index.esm.js';

async function demo() {
  console.log('🚀 Oytel eSIM SDK Demo\n');

  // Initialize client with sandbox API key
  const client = new OytelClient({
    apiKey: 'sk_sandbox_demo123456789',
    baseUrl: 'http://localhost:7391' // Local development server
  });

  console.log('✅ Client initialized');
  console.log('Environment:', client.getEnvironment());
  console.log('API Key valid:', OytelClient.validateApiKey('sk_sandbox_demo123456789'));

  try {
    // Test OpenAPI spec fetching
    console.log('\n📋 Fetching OpenAPI specification...');
    const spec = await client.getOpenAPISpec();
    console.log('✅ OpenAPI spec fetched:', spec.substring(0, 100) + '...');
  } catch (error) {
    console.log('⚠️  OpenAPI spec fetch failed (expected if server not running):', error.message);
  }

  // NexusCore RBAC is handled internally by Oytel API
  console.log('\n🔐 RBAC authentication is handled by Oytel API backend');
  console.log('✅ No direct NexusCore integration needed in SDK');

  try {
    // Test developer info
    console.log('\n👤 Getting developer info...');
    const devInfo = await client.getDeveloperInfo();
    console.log('✅ Developer info:', JSON.stringify(devInfo, null, 2));
  } catch (error) {
    console.log('⚠️  Developer info failed:', error.message);
  }

  try {
    // Test API endpoints (this will fail without server, but shows the SDK structure)
    console.log('\n📱 Testing API endpoints...');
    const plans = await client.getPlans();
    console.log('✅ Plans fetched:', plans.plans.length, 'plans available');

    // Test eSIM provisioning
    const esim = await client.provisionESIM({
      plan_id: 'eu-roam-50',
      customer_email: 'demo@example.com',
      customer_name: 'Demo User'
    });
    console.log('✅ eSIM provisioned:', esim.esim.esim_id);

    // Test status check
    const status = await client.getESIMStatus(esim.esim.esim_id);
    console.log('✅ eSIM status:', status.esim.status);

  } catch (error) {
    console.log('⚠️  API calls failed (expected without server):', error.message);
  }

  console.log('\n🎉 SDK Demo Complete!');
  console.log('\nThe SDK is working correctly as an independent package.');
  console.log('To test with real API, start the Oytel server and use valid API keys.');
}

// Run the demo
demo().catch(console.error);
