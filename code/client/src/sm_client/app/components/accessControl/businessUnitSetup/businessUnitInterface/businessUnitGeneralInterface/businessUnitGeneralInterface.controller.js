// LINT_TAG CF95C81273C03EB30EA7FA4F4AF3E222B4C12AE3A2C3F87AE99B370EFD875E7
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../../businessUnitSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from '../../../../grid/grid.controller';

class businessUnitGeneralInterfaceController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitGeneralInterface', dataService, businessUnitSetupDomain, businessUnitGeneralInterfaceService, $state, $stateParams, $q, $scope, $timeout);
        this.transactionType = ["", "Internal", "Supplier"];
        this.queryData = {};
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceProfiles = [];
        this.activate();
    }

    activate() {
        this.getInterfaceProfile();
        this.gridIntefaceConfig = this.gridIntefaceConfig(this);
    }

    getInterfaceProfile() {
        this.interfaceProfiles = [];
        let params = {
            businessUnit: this.userData.businessUnit,
        }
        this.dataService.getInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#menuItemBuWarningModal").modal("show")
            }
            else {
                this.interfaceProfiles = data.data.interfaceProfileToBuDTO;
                this.gridInterfaceContainer = "gridInterfaceContainer";
                this.gridIntefaceConfig = this.gridIntefaceConfig(this);
                angular.element("#gtSelectModal").modal("show");
            }
        })
    }

    gridIntefaceConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getIntefaceGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.columnMinWidth = 200;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getIntefaceGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: '',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'profileName',
                caption: lang.PROFILE_NAME
            },
            {
                alignment: 'center',
                dataField: 'serviceType',
                caption: lang.INTERFACE_TYPE
            },
            {
                alignment: 'center',
                dataField: 'mrpVersion',
                caption: lang.INTERFACE_VERSION
            },
            {
                alignment: 'center',
                dataField: 'interfaceDbType',
                caption: lang.INTERFACE_DATABASE_TYPE
            },
            {
                alignment: 'center',
                dataField: 'dbDriver',
                caption: lang.INTERFACE_DATABASE
            },
            {
                alignment: 'center',
                dataField: 'schemaName',
                caption: lang.USERNAME
            },
            {
                alignment: 'center',
                dataField: 'schemaPassword',
                caption: lang.Password
            }
        ]
        return columns;
    }

    addInterfaceProfile() {
        angular.element("#menuItemBuWarningYesNoModal").modal("show");
    }

    softWarningMessageClickYes() {
        let params = angular.copy(this.queryData);
        params.deleteProfile = false;
        params.dbConnUrl = 'string';
        this.dataService.saveInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#menuItemBuWarningModal").modal("show")
            }
            else {

                angular.element("#menuItemBuWarningYesNoModal").modal("hide");
                this.getInterfaceProfile();
            }
        })
    }
}

export default businessUnitGeneralInterfaceController;
