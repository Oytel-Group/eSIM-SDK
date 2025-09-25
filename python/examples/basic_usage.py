"""
Basic Usage Example - Oytel eSIM SDK

This example shows how to:
1. Initialize the client
2. Get available plans  
3. Provision an eSIM
4. Check eSIM status
"""

from oytel import OytelClient

def main():
    # Initialize client
    client = OytelClient(
        api_key='sk_sandbox_your_key_here',  # Replace with your API key
        environment='sandbox'  # Use 'production' for live
    )
    
    try:
        print('🚀 Oytel eSIM SDK - Basic Usage Example\n')
        
        # 1. Get available plans
        print('📋 Fetching available plans...')
        plans = client.get_plans()
        print(f'✅ Found {len(plans)} plans available\n')
        
        # Display first few plans
        for plan in plans[:3]:
            print(f'📱 {plan["name"]}')
            print(f'   Data: {plan["features"]["uk_data"]}')
            print(f'   Price: £{plan["pricing"]["1_month"]}/month')
            print('')
        
        # 2. Provision an eSIM
        print('📞 Provisioning eSIM...')
        esim = client.provision_esim(
            plan_id=plans[0]['id'],
            term_months=1,
            customer_email='demo@example.com',
            customer_name='Demo Customer'
        )
        
        print('✅ eSIM Provisioned Successfully!')
        print(f'   eSIM ID: {esim["esim_id"]}')
        print(f'   ICCID: {esim["iccid"]}')
        print(f'   Mobile Number: {esim["mobile_number"]}')
        print(f'   QR Code: {esim["qr_code_url"]}')
        print('')
        
        # 3. Check eSIM status
        print('📊 Checking eSIM status...')
        status = client.get_esim_status(esim['esim_id'])
        print('✅ Status Retrieved:')
        print(f'   Status: {status["status"]}')
        print(f'   Data Used: {status["usage"]["data_used_mb"]}MB')
        print(f'   Expires: {status["expires_at"]}')
        
    except Exception as error:
        print(f'❌ Error: {error}')


if __name__ == '__main__':
    main()
