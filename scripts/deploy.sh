#!/bin/bash

# SaaS Blog CMS Deployment Script
# This script handles local deployment to Cloudflare Pages

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_dependencies() {
    print_status "Checking dependencies..."
    
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18 or later."
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm."
        exit 1
    fi
    
    if ! command -v wrangler &> /dev/null; then
        print_warning "Wrangler CLI is not installed. Installing globally..."
        npm install -g wrangler
    fi
    
    print_success "All dependencies are available."
}

# Check environment variables
check_environment() {
    print_status "Checking environment variables..."
    
    if [ -z "$PUBLIC_SANITY_PROJECT_ID" ]; then
        print_warning "PUBLIC_SANITY_PROJECT_ID is not set. Using demo project."
    fi
    
    if [ -z "$PUBLIC_SANITY_DATASET" ]; then
        print_warning "PUBLIC_SANITY_DATASET is not set. Using 'production'."
    fi
    
    print_success "Environment check completed."
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    npm ci
    print_success "Dependencies installed."
}

# Run tests
run_tests() {
    print_status "Running tests..."
    
    # Type checking
    print_status "Running type check..."
    npm run type-check
    
    # Linting
    print_status "Running linter..."
    npm run lint
    
    # Format check
    print_status "Checking code formatting..."
    npm run format:check
    
    # Unit tests
    print_status "Running unit tests..."
    npm run test:run
    
    print_success "All tests passed."
}

# Build the project
build_project() {
    print_status "Building project..."
    
    # Clean previous build
    npm run clean
    
    # Build
    npm run build
    
    print_success "Project built successfully."
}

# Deploy to Cloudflare Pages
deploy_to_cloudflare() {
    local environment=${1:-production}
    
    print_status "Deploying to Cloudflare Pages (${environment})..."
    
    if [ "$environment" = "preview" ]; then
        wrangler pages deploy dist --env preview
    else
        wrangler pages deploy dist --env production
    fi
    
    print_success "Deployment completed!"
}

# Main deployment function
main() {
    local environment=${1:-production}
    local skip_tests=${2:-false}
    
    print_status "Starting deployment process..."
    print_status "Environment: $environment"
    print_status "Skip tests: $skip_tests"
    
    # Check dependencies
    check_dependencies
    
    # Check environment
    check_environment
    
    # Install dependencies
    install_dependencies
    
    # Run tests (unless skipped)
    if [ "$skip_tests" != "true" ]; then
        run_tests
    else
        print_warning "Skipping tests as requested."
    fi
    
    # Build project
    build_project
    
    # Deploy
    deploy_to_cloudflare "$environment"
    
    print_success "Deployment process completed successfully!"
    print_status "Your site should be available at: https://saas-blog-cms.pages.dev"
}

# Help function
show_help() {
    echo "SaaS Blog CMS Deployment Script"
    echo ""
    echo "Usage: $0 [environment] [options]"
    echo ""
    echo "Environments:"
    echo "  production  Deploy to production (default)"
    echo "  preview     Deploy to preview environment"
    echo ""
    echo "Options:"
    echo "  --skip-tests    Skip running tests before deployment"
    echo "  --help          Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                    # Deploy to production with tests"
    echo "  $0 preview            # Deploy to preview with tests"
    echo "  $0 production --skip-tests  # Deploy to production without tests"
}

# Parse command line arguments
case "$1" in
    --help|-h)
        show_help
        exit 0
        ;;
    preview|production)
        environment="$1"
        shift
        ;;
    *)
        environment="production"
        ;;
esac

# Check for skip tests flag
skip_tests="false"
while [[ $# -gt 0 ]]; do
    case $1 in
        --skip-tests)
            skip_tests="true"
            shift
            ;;
        *)
            print_error "Unknown option: $1"
            show_help
            exit 1
            ;;
    esac
done

# Run main function
main "$environment" "$skip_tests"