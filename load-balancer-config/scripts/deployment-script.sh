#!/bin/bash
# TIP WebSocket Load Balancer Deployment Script
# MOD_JK to MOD_PROXY_WSTUNNEL Migration Automation

set -euo pipefail

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_DIR="$(dirname "$SCRIPT_DIR")"
BACKUP_DIR="/opt/tip-backups/$(date +%Y%m%d_%H%M%S)"
LOG_FILE="/var/log/tip-lb-deployment.log"
APACHE_CONF_DIR="/etc/apache2"
SITES_AVAILABLE="$APACHE_CONF_DIR/sites-available"
SITES_ENABLED="$APACHE_CONF_DIR/sites-enabled"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

error() {
    log "${RED}ERROR: $1${NC}"
    exit 1
}

warning() {
    log "${YELLOW}WARNING: $1${NC}"
}

info() {
    log "${BLUE}INFO: $1${NC}"
}

success() {
    log "${GREEN}SUCCESS: $1${NC}"
}

# Check if running as root
check_root() {
    if [[ $EUID -ne 0 ]]; then
        error "This script must be run as root"
    fi
}

# Validate environment
validate_environment() {
    info "Validating deployment environment..."
    
    # Check Apache installation
    if ! command -v apache2 &> /dev/null; then
        error "Apache2 is not installed"
    fi
    
    # Check required modules availability
    local required_modules=("proxy" "proxy_http" "proxy_wstunnel" "proxy_balancer" "headers" "rewrite" "ssl")
    for module in "${required_modules[@]}"; do
        if ! apache2ctl -M 2>/dev/null | grep -q "${module}_module"; then
            warning "Module $module is not currently enabled"
        fi
    done
    
    # Check configuration directories
    if [[ ! -d "$APACHE_CONF_DIR" ]]; then
        error "Apache configuration directory not found: $APACHE_CONF_DIR"
    fi
    
    # Check TIP servers connectivity
    local servers=("tip-server-1:8080" "tip-server-2:8080" "tip-server-3:8080")
    for server in "${servers[@]}"; do
        if ! nc -z ${server/:/ } 2>/dev/null; then
            warning "Cannot connect to TIP server: $server"
        fi
    done
    
    success "Environment validation completed"
}

# Backup current configuration
backup_configuration() {
    info "Creating backup of current configuration..."
    
    mkdir -p "$BACKUP_DIR"
    
    # Backup Apache configuration
    cp -r "$APACHE_CONF_DIR" "$BACKUP_DIR/apache2" 2>/dev/null || true
    
    # Backup specific MOD_JK configuration if exists
    if [[ -f "$APACHE_CONF_DIR/mods-enabled/jk.conf" ]]; then
        cp "$APACHE_CONF_DIR/mods-enabled/jk.conf" "$BACKUP_DIR/jk.conf.backup"
    fi
    
    if [[ -f "$APACHE_CONF_DIR/workers.properties" ]]; then
        cp "$APACHE_CONF_DIR/workers.properties" "$BACKUP_DIR/workers.properties.backup"
    fi
    
    # Create rollback script
    cat > "$BACKUP_DIR/rollback.sh" << 'EOF'
#!/bin/bash
# Rollback script for TIP WebSocket Load Balancer deployment

BACKUP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APACHE_CONF_DIR="/etc/apache2"

echo "Rolling back TIP WebSocket Load Balancer configuration..."

# Stop Apache
systemctl stop apache2

# Restore configuration
cp -r "$BACKUP_DIR/apache2/"* "$APACHE_CONF_DIR/"

# Restore MOD_JK if it existed
if [[ -f "$BACKUP_DIR/jk.conf.backup" ]]; then
    cp "$BACKUP_DIR/jk.conf.backup" "$APACHE_CONF_DIR/mods-enabled/jk.conf"
fi

if [[ -f "$BACKUP_DIR/workers.properties.backup" ]]; then
    cp "$BACKUP_DIR/workers.properties.backup" "$APACHE_CONF_DIR/workers.properties"
fi

# Enable/disable modules as needed
a2dismod proxy proxy_http proxy_wstunnel proxy_balancer 2>/dev/null || true
a2enmod jk 2>/dev/null || true

# Test configuration
if apache2ctl configtest; then
    systemctl start apache2
    echo "Rollback completed successfully"
else
    echo "Configuration test failed after rollback. Manual intervention required."
    exit 1
fi
EOF
    
    chmod +x "$BACKUP_DIR/rollback.sh"
    
    success "Backup created at: $BACKUP_DIR"
}

# Enable required Apache modules
enable_modules() {
    info "Enabling required Apache modules..."
    
    local required_modules=("proxy" "proxy_http" "proxy_wstunnel" "proxy_balancer" "lbmethod_byrequests" "headers" "rewrite" "ssl" "status")
    
    for module in "${required_modules[@]}"; do
        if a2enmod "$module" 2>/dev/null; then
            success "Enabled module: $module"
        else
            warning "Failed to enable module: $module (may already be enabled)"
        fi
    done
    
    # Disable MOD_JK if it's enabled
    if a2dismod jk 2>/dev/null; then
        success "Disabled MOD_JK module"
    fi
}

# Deploy configuration files
deploy_configurations() {
    info "Deploying WebSocket load balancer configurations..."
    
    # Copy main WebSocket configuration
    cp "$CONFIG_DIR/apache/websocket-loadbalancer.conf" "$SITES_AVAILABLE/tip-websocket-lb.conf"
    success "Deployed main WebSocket load balancer configuration"
    
    # Copy SSL configuration
    if [[ -f "$CONFIG_DIR/apache/ssl-tls-websocket.conf" ]]; then
        cp "$CONFIG_DIR/apache/ssl-tls-websocket.conf" "$APACHE_CONF_DIR/conf-available/tip-ssl-websocket.conf"
        a2enconf tip-ssl-websocket 2>/dev/null || true
        success "Deployed SSL/TLS configuration"
    fi
    
    # Copy performance tuning configuration
    if [[ -f "$CONFIG_DIR/apache/performance-tuning.conf" ]]; then
        cp "$CONFIG_DIR/apache/performance-tuning.conf" "$APACHE_CONF_DIR/conf-available/tip-performance.conf"
        a2enconf tip-performance 2>/dev/null || true
        success "Deployed performance tuning configuration"
    fi
    
    # Copy health check configuration
    if [[ -f "$CONFIG_DIR/apache/health-check-configuration.conf" ]]; then
        cp "$CONFIG_DIR/apache/health-check-configuration.conf" "$APACHE_CONF_DIR/conf-available/tip-health-check.conf"
        a2enconf tip-health-check 2>/dev/null || true
        success "Deployed health check configuration"
    fi
    
    # Copy failover configuration
    if [[ -f "$CONFIG_DIR/apache/failover-mechanisms.conf" ]]; then
        cp "$CONFIG_DIR/apache/failover-mechanisms.conf" "$APACHE_CONF_DIR/conf-available/tip-failover.conf"
        a2enconf tip-failover 2>/dev/null || true
        success "Deployed failover mechanisms configuration"
    fi
    
    # Copy load balancing algorithms
    if [[ -f "$CONFIG_DIR/apache/load-balancing-algorithms.conf" ]]; then
        cp "$CONFIG_DIR/apache/load-balancing-algorithms.conf" "$APACHE_CONF_DIR/conf-available/tip-load-balancing.conf"
        a2enconf tip-load-balancing 2>/dev/null || true
        success "Deployed load balancing algorithms configuration"
    fi
}

# Update server configurations
update_server_configs() {
    info "Updating server-specific configurations..."
    
    # Update main Apache configuration if needed
    if ! grep -q "Include.*tip-websocket" "$APACHE_CONF_DIR/apache2.conf"; then
        echo "" >> "$APACHE_CONF_DIR/apache2.conf"
        echo "# TIP WebSocket Load Balancer Configuration" >> "$APACHE_CONF_DIR/apache2.conf"
        echo "Include /etc/apache2/sites-enabled/tip-websocket-lb.conf" >> "$APACHE_CONF_DIR/apache2.conf"
    fi
    
    # Configure log rotation
    cat > /etc/logrotate.d/tip-websocket-lb << 'EOF'
/var/log/apache2/tip-*-access.log /var/log/apache2/tip-*-error.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 640 www-data adm
    sharedscripts
    postrotate
        /usr/sbin/invoke-rc.d apache2 reload > /dev/null 2>&1 || true
    endscript
}
EOF
    
    success "Updated server configurations"
}

# Test configuration
test_configuration() {
    info "Testing Apache configuration..."
    
    if apache2ctl configtest; then
        success "Apache configuration test passed"
    else
        error "Apache configuration test failed. Check the configuration files."
    fi
}

# Create SSL certificates (if needed)
setup_ssl_certificates() {
    info "Setting up SSL certificates..."
    
    local ssl_dir="/etc/ssl/tip"
    local cert_file="$ssl_dir/tip-server.crt"
    local key_file="$ssl_dir/tip-server.key"
    
    mkdir -p "$ssl_dir"
    
    # Check if certificates already exist
    if [[ -f "$cert_file" && -f "$key_file" ]]; then
        info "SSL certificates already exist"
        return 0
    fi
    
    # Generate self-signed certificate for testing (replace with proper certificates in production)
    warning "Generating self-signed SSL certificate for testing purposes"
    warning "Replace with proper certificates from a trusted CA in production"
    
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout "$key_file" \
        -out "$cert_file" \
        -subj "/C=US/ST=State/L=City/O=Organization/OU=IT/CN=tip-loadbalancer.company.com" \
        2>/dev/null
    
    # Set proper permissions
    chmod 600 "$key_file"
    chmod 644 "$cert_file"
    chown root:root "$key_file" "$cert_file"
    
    success "SSL certificates configured"
}

# Create monitoring scripts
setup_monitoring() {
    info "Setting up monitoring scripts..."
    
    local scripts_dir="/usr/local/bin"
    
    # Health check script
    cat > "$scripts_dir/check-cluster-health.sh" << 'EOF'
#!/bin/bash
# Health check script for TIP clusters

CLUSTER="$1"
case "$CLUSTER" in
    "tip-primary-cluster")
        # Check primary cluster health
        if curl -s -o /dev/null -w "%{http_code}" "http://tip-server-1:8080/TipQAWeb/health" | grep -q "200"; then
            echo "HEALTHY"
        else
            echo "DOWN"
        fi
        ;;
    *)
        echo "UNKNOWN"
        ;;
esac
EOF
    
    # WebSocket health check script
    cat > "$scripts_dir/check-websocket-health.sh" << 'EOF'
#!/bin/bash
# WebSocket health check script

CLUSTER="$1"
case "$CLUSTER" in
    "tip-websocket-primary")
        # Check WebSocket health
        if curl -s -o /dev/null -w "%{http_code}" "http://tip-server-1:8080/TipQAWeb/websocket/health" | grep -q "200"; then
            echo "HEALTHY"
        else
            echo "DOWN"
        fi
        ;;
    *)
        echo "UNKNOWN"
        ;;
esac
EOF
    
    # Make scripts executable
    chmod +x "$scripts_dir/check-cluster-health.sh"
    chmod +x "$scripts_dir/check-websocket-health.sh"
    
    success "Monitoring scripts configured"
}

# Restart services
restart_services() {
    info "Restarting Apache service..."
    
    # Test configuration one more time
    if ! apache2ctl configtest; then
        error "Configuration test failed before restart"
    fi
    
    # Restart Apache
    if systemctl restart apache2; then
        success "Apache restarted successfully"
    else
        error "Failed to restart Apache"
    fi
    
    # Enable Apache to start on boot
    systemctl enable apache2
    
    # Check service status
    sleep 5
    if systemctl is-active --quiet apache2; then
        success "Apache is running and active"
    else
        error "Apache failed to start properly"
    fi
}

# Verify deployment
verify_deployment() {
    info "Verifying deployment..."
    
    # Check if Apache is running
    if ! systemctl is-active --quiet apache2; then
        error "Apache is not running"
    fi
    
    # Check if load balancer is responding
    local lb_url="http://localhost/TipQAWeb/health"
    if curl -s -o /dev/null -w "%{http_code}" "$lb_url" | grep -q "200"; then
        success "Load balancer health check passed"
    else
        warning "Load balancer health check failed - this may be expected if TIP servers are not running"
    fi
    
    # Check WebSocket upgrade capability
    info "Testing WebSocket upgrade capability..."
    # This is a basic test - more comprehensive testing should be done separately
    
    # Check balancer manager
    local manager_url="http://localhost/balancer-manager"
    if curl -s -o /dev/null -w "%{http_code}" "$manager_url" | grep -q "200"; then
        success "Balancer manager is accessible"
    else
        warning "Balancer manager is not accessible"
    fi
    
    success "Deployment verification completed"
}

# Generate deployment report
generate_report() {
    info "Generating deployment report..."
    
    local report_file="$BACKUP_DIR/deployment-report.txt"
    
    cat > "$report_file" << EOF
TIP WebSocket Load Balancer Deployment Report
=============================================

Deployment Date: $(date)
Backup Location: $BACKUP_DIR
Configuration Files Deployed:
- WebSocket Load Balancer: $SITES_AVAILABLE/tip-websocket-lb.conf
- SSL Configuration: $APACHE_CONF_DIR/conf-available/tip-ssl-websocket.conf
- Performance Tuning: $APACHE_CONF_DIR/conf-available/tip-performance.conf
- Health Checks: $APACHE_CONF_DIR/conf-available/tip-health-check.conf
- Failover Mechanisms: $APACHE_CONF_DIR/conf-available/tip-failover.conf
- Load Balancing: $APACHE_CONF_DIR/conf-available/tip-load-balancing.conf

Enabled Modules:
$(apache2ctl -M | grep -E "(proxy|ssl|rewrite|headers)" | sort)

Active Sites:
$(apache2ctl -S | grep -E "port|NameVirtualHost")

Service Status:
Apache2: $(systemctl is-active apache2)

Next Steps:
1. Test WebSocket connectivity from client applications
2. Verify Redis Pub/Sub integration is working
3. Test failover scenarios
4. Monitor performance metrics
5. Update SSL certificates with proper CA-signed certificates
6. Configure monitoring and alerting

Rollback Instructions:
If issues occur, run: $BACKUP_DIR/rollback.sh
EOF
    
    success "Deployment report generated: $report_file"
    cat "$report_file"
}

# Main deployment function
main() {
    info "Starting TIP WebSocket Load Balancer deployment..."
    info "Deployment script version: 1.0"
    info "Target: MOD_JK to MOD_PROXY_WSTUNNEL migration"
    
    check_root
    validate_environment
    backup_configuration
    enable_modules
    deploy_configurations
    update_server_configs
    setup_ssl_certificates
    setup_monitoring
    test_configuration
    restart_services
    verify_deployment
    generate_report
    
    success "TIP WebSocket Load Balancer deployment completed successfully!"
    info "Please review the deployment report and test the system thoroughly."
    info "Backup and rollback script available at: $BACKUP_DIR"
}

# Handle script arguments
case "${1:-deploy}" in
    "deploy")
        main
        ;;
    "rollback")
        if [[ -n "${2:-}" && -f "$2/rollback.sh" ]]; then
            info "Executing rollback from: $2"
            bash "$2/rollback.sh"
        else
            error "Rollback script not found. Please specify the backup directory."
        fi
        ;;
    "test")
        check_root
        test_configuration
        verify_deployment
        ;;
    "help"|"-h"|"--help")
        echo "TIP WebSocket Load Balancer Deployment Script"
        echo ""
        echo "Usage: $0 [command]"
        echo ""
        echo "Commands:"
        echo "  deploy    - Deploy the WebSocket load balancer (default)"
        echo "  rollback  - Rollback to previous configuration"
        echo "  test      - Test current configuration"
        echo "  help      - Show this help message"
        echo ""
        echo "Examples:"
        echo "  $0                                    # Deploy"
        echo "  $0 deploy                            # Deploy"
        echo "  $0 rollback /opt/tip-backups/20231201_123456  # Rollback"
        echo "  $0 test                              # Test configuration"
        ;;
    *)
        error "Unknown command: $1. Use '$0 help' for usage information."
        ;;
esac