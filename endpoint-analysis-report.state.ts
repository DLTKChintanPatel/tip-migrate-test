// LINT_TAG Endpoint Analysis Report State Configuration
'use strict';

import { StateProvider } from '@uirouter/angular';

export const endpointAnalysisReportState = {
    name: 'endpointAnalysisReport',
    url: '/endpoint-analysis-report',
    component: 'EndpointAnalysisReportComponent',
    data: {
        displayName: 'Endpoint Analysis Report',
        module: 'ADMIN',
        requiresAuth: true,
        permissions: ['ADMIN_ACCESS', 'SYSTEM_ANALYSIS_ACCESS']
    },
    resolve: {
        // Add any resolvers if needed
        userPermissions: ['UserService', function(UserService) {
            return UserService.getCurrentUserPermissions();
        }]
    }
};

// Function to configure the state with UI-Router
export function configureEndpointAnalysisReportState($stateProvider: StateProvider) {
    $stateProvider.state(endpointAnalysisReportState);
}

// Export for module configuration
export default {
    state: endpointAnalysisReportState,
    configure: configureEndpointAnalysisReportState
};