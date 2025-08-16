import angular from 'angular';
import assetManagementComponent from './assetManagement/assetManagement.component';
import errorComponent from './error/error.component';
import waitingComponent from './waiting/waiting.component';
import gridComponent from './grid/grid.component';
import attachmentBarModule from './attachmentBar/attachmentBar';

export default angular.module('app.components', [
    attachmentBarModule.name
])
.directive('assetManagement', assetManagementComponent)
.directive('error', errorComponent)
.directive('waiting', waitingComponent)
.directive('grid', gridComponent);