'use strict';
import $log from 'hlog';
import AuditSchedulingController from '../auditScheduling.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
 

class AuditSchedulingListController extends AuditSchedulingController {
    constructor(auditSchedulingListService, dataService, $state, auditschedulingdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('auditSchedulingList', dataService, auditschedulingdomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.name = 'auditSchedulingList';
        this.stateParams = $stateParams;
        this.location =  $location;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.auditSchedulingListService = auditSchedulingListService;
        this.gridContainer = this.enums.AUDIT_SCHEDULE_LIST_GRID_CONTAINER;
        this.auditListGenericName = this.enums.AUDIT_SCHEDULE_LIST_GRID_GENERIC_NAME;
        this.gridInstance = null;
        this.gridConfig = null;
        var self = this;
        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);;
            });
        }

    }

    activate(self){
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component

        this.gridConfig['columns'] = this.auditSchedulingListService.getAuditScheduleListGridColumns(self.vari[0]);
        this.gridConfig['columnResizingMode'] = 'widget';
        this.gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick');
            this.navigateBasedOnStatus(e.data, this.fromState);
        }

        this.gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            var dataGrid = getGridInstance(this.gridContainer);

            var lastSelectedRow = this.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();

        }   
        this.gridConfig['selectedRowKeys'] = [1];

        this.gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.auditScheduleListGenericName);
        this.gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.auditScheduleListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);

    }

    
    scheduleAudit(){
        this.auditSchedulingListService.getAuditSchedulingTypeSelect()
        .then(data => {
            console.log(data);
        });
        angular.element('#auditType').modal('show');
    }

    
}

export default AuditSchedulingListController;
