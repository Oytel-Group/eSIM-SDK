# Oytel eSIM SDK Changelog

## [2.1.0] - 2025-10-01

### 🎉 White-Label Update

#### Changed
- **BREAKING:** Package IDs now use white-label format
  - Old: `esimnet-uk-o2-travel-plus-wholesale`
  - New: `pkg-T1RfNTAwMDBN-uk`
- **BREAKING:** Order IDs now use Oytel branding
  - Old: `esimaccess_B23051616050537`
  - New: `OYT-1696161234567-A7X9K2`

#### Added
- White-label package ID support
- Site-specific branding (OYTEL MOBILE, OYTEL EU, OYTEL WHOLESALE)
- Dynamic site URLs in responses
- Notification preferences API support

#### Fixed
- Python SDK example updated with correct package ID format
- All documentation updated to reflect white-label changes

#### Migration Guide
```python
# Before (v2.0.0)
result = client.provision_b2b_esim(
    package_id="esimnet-uk-o2-travel-plus-wholesale",
    customer_email="customer@example.com"
)

# After (v2.1.0)
result = client.provision_b2b_esim(
    package_id="pkg-T1RfNTAwMDBN-uk",  # Use white-label ID
    customer_email="customer@example.com"
)

# Order ID format changed
print(result['order_id'])  # Now: OYT-1696161234567-A7X9K2
```

---

## [2.0.0] - 2025-09-30

### 🚀 Initial Production Release

#### Added
- Complete B2B wholesale eSIM provisioning
- Multi-provider support (eSIM.Net + eSIMAccess)
- RBAC security with 5 role levels
- Wallet-based billing system
- Real-time eSIM provisioning
- Sandbox and production environments
- Comprehensive error handling
- Rate limiting support
- TypeScript support (JavaScript SDK)
- Type hints (Python SDK)
- Full test coverage

#### Security
- JWT authentication
- API key authentication (sandbox/production)
- Role-based access control
- Secure credential management
- Input validation
- SQL injection prevention

#### Documentation
- Complete API reference
- Integration guides
- Code examples
- Best practices
- Security guidelines

---

## Version Support

| Version | Status | Support Until |
|---------|--------|---------------|
| 2.1.x   | ✅ Current | Active |
| 2.0.x   | ⚠️ Deprecated | 2025-12-31 |
| 1.x.x   | ❌ Unsupported | - |

---

## Upgrade Instructions

### From 2.0.0 to 2.1.0

**Impact:** Medium - Package and Order ID formats changed

**Steps:**
1. Update SDK version
2. Update package IDs in your code to white-label format
3. Update any order ID parsing logic
4. Test in sandbox environment
5. Deploy to production

**Breaking Changes:**
- Package ID format changed (provider names removed)
- Order ID format changed (Oytel branding added)

**Non-Breaking Changes:**
- All API endpoints remain the same
- Authentication methods unchanged
- Response structures compatible

---

## Support

- **Documentation:** https://oytel.online/developers
- **API Reference:** https://oytel.online/docs/api
- **Support:** support@oytel.online
- **Issues:** https://github.com/ThePhotoCodeGrapher/Oytel-Mobile/issues
