#!/bin/bash

# SaaS Blog CMS Setup Script
# This script helps set up the development environment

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

# Check Node.js version
check_node_version() {
    print_status "Checking Node.js version..."
    
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18 or later."
        print_status "Visit: https://nodejs.org/"
        exit 1
    fi
    
    local node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$node_version" -lt 18 ]; then
        print_error "Node.js version $node_version is not supported. Please upgrade to Node.js 18 or later."
        exit 1
    fi
    
    print_success "Node.js $(node -v) is installed."
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    # Install main project dependencies
    npm install
    
    # Install Sanity Studio dependencies
    if [ -d "studio" ]; then
        print_status "Installing Sanity Studio dependencies..."
        cd studio
        npm install
        cd ..
    fi
    
    print_success "Dependencies installed successfully."
}

# Setup environment files
setup_environment() {
    print_status "Setting up environment files..."
    
    # Create .env file if it doesn't exist
    if [ ! -f ".env" ]; then
        print_status "Creating .env file from template..."
        cp .env.example .env
        print_warning "Please update .env file with your actual values."
    else
        print_status ".env file already exists."
    fi
    
    # Create studio .env file if it doesn't exist
    if [ -d "studio" ] && [ ! -f "studio/.env" ]; then
        print_status "Creating studio/.env file from template..."
        cp studio/.env.example studio/.env
        print_warning "Please update studio/.env file with your Sanity project details."
    fi
    
    print_success "Environment files setup completed."
}

# Setup Git hooks (optional)
setup_git_hooks() {
    print_status "Setting up Git hooks..."
    
    # Create pre-commit hook
    mkdir -p .git/hooks
    
    cat > .git/hooks/pre-commit << 'EOF'
#!/bin/bash
# Pre-commit hook for SaaS Blog CMS

echo "Running pre-commit checks..."

# Run type check
npm run type-check
if [ $? -ne 0 ]; then
    echo "Type check failed. Please fix the errors before committing."
    exit 1
fi

# Run linter
npm run lint
if [ $? -ne 0 ]; then
    echo "Linting failed. Please fix the errors before committing."
    exit 1
fi

# Run format check
npm run format:check
if [ $? -ne 0 ]; then
    echo "Code formatting check failed. Run 'npm run format' to fix."
    exit 1
fi

echo "Pre-commit checks passed!"
EOF

    chmod +x .git/hooks/pre-commit
    print_success "Git hooks setup completed."
}

# Install global tools
install_global_tools() {
    print_status "Installing global tools..."
    
    # Install Wrangler CLI for Cloudflare deployment
    if ! command -v wrangler &> /dev/null; then
        print_status "Installing Wrangler CLI..."
        npm install -g wrangler
    else
        print_status "Wrangler CLI is already installed."
    fi
    
    print_success "Global tools installation completed."
}

# Verify setup
verify_setup() {
    print_status "Verifying setup..."
    
    # Check if build works
    print_status "Testing build process..."
    npm run build
    
    # Check if dev server starts (just test the command, don't actually start)
    print_status "Verifying dev server configuration..."
    timeout 10s npm run dev > /dev/null 2>&1 || true
    
    print_success "Setup verification completed."
}

# Show next steps
show_next_steps() {
    print_success "Setup completed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Update .env file with your Sanity project details"
    echo "2. If using Sanity Studio, update studio/.env file"
    echo "3. Run 'npm run dev' to start the development server"
    echo "4. Run 'npm run studio' to start Sanity Studio (if configured)"
    echo "5. Visit http://localhost:4321 to see your site"
    echo ""
    echo "For deployment:"
    echo "1. Set up Cloudflare Pages project"
    echo "2. Configure environment variables in Cloudflare dashboard"
    echo "3. Run './scripts/deploy.sh' to deploy"
    echo ""
    echo "For more information, see README.md"
}

# Main setup function
main() {
    print_status "Starting SaaS Blog CMS setup..."
    
    # Check Node.js version
    check_node_version
    
    # Install dependencies
    install_dependencies
    
    # Setup environment
    setup_environment
    
    # Install global tools
    install_global_tools
    
    # Setup Git hooks
    if [ -d ".git" ]; then
        setup_git_hooks
    else
        print_warning "Not a Git repository. Skipping Git hooks setup."
    fi
    
    # Verify setup
    verify_setup
    
    # Show next steps
    show_next_steps
}

# Help function
show_help() {
    echo "SaaS Blog CMS Setup Script"
    echo ""
    echo "This script sets up the development environment for SaaS Blog CMS."
    echo ""
    echo "Usage: $0 [options]"
    echo ""
    echo "Options:"
    echo "  --help          Show this help message"
    echo "  --skip-verify   Skip setup verification"
    echo ""
    echo "What this script does:"
    echo "1. Checks Node.js version (requires 18+)"
    echo "2. Installs project dependencies"
    echo "3. Sets up environment files"
    echo "4. Installs global tools (Wrangler CLI)"
    echo "5. Sets up Git hooks"
    echo "6. Verifies the setup"
}

# Parse command line arguments
skip_verify="false"
while [[ $# -gt 0 ]]; do
    case $1 in
        --help|-h)
            show_help
            exit 0
            ;;
        --skip-verify)
            skip_verify="true"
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
if [ "$skip_verify" = "true" ]; then
    print_warning "Skipping setup verification as requested."
fi

main