#!/bin/bash

echo "🚀 TESTING ALL OYTEL eSIM SDKs"
echo "=============================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test results
JS_RESULT=0
PYTHON_RESULT=0
RUBY_RESULT=0

echo -e "${BLUE}📦 Testing JavaScript SDK...${NC}"
echo "------------------------------"
cd javascript
npm run test:api
JS_RESULT=$?
cd ..

echo ""
echo -e "${BLUE}🐍 Testing Python SDK...${NC}"
echo "-------------------------"
cd python
python3 test_client.py
PYTHON_RESULT=$?
cd ..

echo ""
echo -e "${BLUE}💎 Testing Ruby SDK...${NC}"
echo "----------------------"
cd ruby
ruby test_client.rb
RUBY_RESULT=$?
cd ..

echo ""
echo "🎯 FINAL SDK TEST RESULTS"
echo "=========================="

if [ $JS_RESULT -eq 0 ]; then
    echo -e "✅ ${GREEN}JavaScript SDK: PASSED${NC}"
else
    echo -e "❌ ${RED}JavaScript SDK: FAILED${NC}"
fi

if [ $PYTHON_RESULT -eq 0 ]; then
    echo -e "✅ ${GREEN}Python SDK: PASSED${NC}"
else
    echo -e "❌ ${RED}Python SDK: FAILED${NC}"
fi

if [ $RUBY_RESULT -eq 0 ]; then
    echo -e "✅ ${GREEN}Ruby SDK: PASSED${NC}"
else
    echo -e "❌ ${RED}Ruby SDK: FAILED${NC}"
fi

echo ""

if [ $JS_RESULT -eq 0 ] && [ $PYTHON_RESULT -eq 0 ] && [ $RUBY_RESULT -eq 0 ]; then
    echo -e "🎉 ${GREEN}ALL SDKs ARE PRODUCTION READY!${NC}"
    echo ""
    echo "📦 Ready for publication:"
    echo "   • JavaScript: npm publish --access public"
    echo "   • Python: python setup.py sdist bdist_wheel && twine upload dist/*"
    echo "   • Ruby: gem build oytel-esim.gemspec && gem push oytel-esim-*.gem"
    echo ""
    echo "🌟 Features implemented in all SDKs:"
    echo "   ✅ OpenAPI integration"
    echo "   ✅ NexusCore RBAC integration"
    echo "   ✅ Comprehensive error handling"
    echo "   ✅ Environment detection (sandbox/production)"
    echo "   ✅ Developer account management"
    echo "   ✅ Full API coverage (plans, provision, status)"
    echo "   ✅ Independent testing"
    echo "   ✅ Production-ready builds"
    exit 0
else
    echo -e "⚠️  ${YELLOW}Some SDKs need attention${NC}"
    exit 1
fi
