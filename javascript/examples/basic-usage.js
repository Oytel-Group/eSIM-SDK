/**
 * Basic Usage Example - Oytel eSIM SDK
 * 
 * This example shows how to:
 * 1. Initialize the client
 * 2. Get available plans
 * 3. Provision an eSIM
 * 4. Check eSIM status
 */

import { OytelClient } from 'oytel-esim-sdk';

// Initialize client
const client = new OytelClient({
  apiKey: 'sk_sandbox_your_key_here', // Replace with your API key
  environment: 'sandbox' // Use 'production' for live
});

async function main() {
  try {
    console.log('🚀 Oytel eSIM SDK - Basic Usage Example\n');

    // 1. Get available plans
    console.log('📋 Fetching available plans...');
    const plans = await client.getPlans();
    console.log(`✅ Found ${plans.length} plans available\n`);

    // Display first few plans
    plans.slice(0, 3).forEach(plan => {
      console.log(`📱 ${plan.name}`);
      console.log(`   Data: ${plan.features.uk_data}`);
      console.log(`   Price: £${plan.pricing['1_month']}/month`);
      console.log('');
    });

    // 2. Provision an eSIM
    console.log('📞 Provisioning eSIM...');
    const esim = await client.provisionESIM({
      plan_id: plans[0].id,
      term_months: 1,
      customer_email: 'demo@example.com',
      customer_name: 'Demo Customer'
    });

    console.log('✅ eSIM Provisioned Successfully!');
    console.log(`   eSIM ID: ${esim.esim_id}`);
    console.log(`   ICCID: ${esim.iccid}`);
    console.log(`   Mobile Number: ${esim.mobile_number}`);
    console.log(`   QR Code: ${esim.qr_code_url}`);
    console.log('');

    // 3. Check eSIM status
    console.log('📊 Checking eSIM status...');
    const status = await client.getESIMStatus(esim.esim_id);
    console.log('✅ Status Retrieved:');
    console.log(`   Status: ${status.status}`);
    console.log(`   Data Used: ${status.usage.data_used_mb}MB`);
    console.log(`   Expires: ${status.expires_at}`);

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// Run the example
main();
