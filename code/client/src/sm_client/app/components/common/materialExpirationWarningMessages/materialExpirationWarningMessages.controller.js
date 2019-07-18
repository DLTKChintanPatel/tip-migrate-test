// LINT_TAG 6839EECA4B4E3AFFFA9B6E0F49FB589176F7A3D35A819BBED1B25EA48221EA48
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
var parentScope = {};
var thisScope = null;

class MaterialExpirationWarningMessagesController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'materialExpirationWarningMessages';
        this.dataService = dataService;
        this.materialExpirationWarningMessagesListGridContainer = 'materialExpirationWarningMessagesListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        thisScope = this;
        this.initialize();
    }

    initialize() {
        this.materialExpirationWarningMessagesListGridConfig = this.getMaterialExpirationWarningMessagesListGridConfig();
        this.materialExpirationWarningMessagesListGridData = [];
    }

    getMaterialExpirationWarningMessagesListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getMaterialExpirationWarningMessagesListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.materialExpirationWarningMessagesListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getMaterialExpirationWarningMessagesListGridColumns(lang) {
        let columns = [
            {
                'alignment': 'center',
                'dataField': 'inventoryItemNumber',
                'caption':   lang.INVENTORY_ITEM_NUMBER,
            },
            {
                'alignment': 'center',
                'dataField': 'partNumber',
                'caption':   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE,
                "format":    'MM/dd/yyyy hh:mm',
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE,
                "format":    'MM/dd/yyyy hh:mm',
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomExpiration',
                "caption":   lang.REMAINING_ROOM_EXPIRATION
            }
        ];

        return columns;
    }

    overrideClicked() {
        parentScope.openMaterialExpirSupervisorOverrideModal();
    }

    cancelClicked() {
        parentScope.cancelClickedFromWarnModal();
    }

    populateData(record) {
        this.materialExpirationWarningMessagesListGridData = record == null ? [] : record;
    }
}

export function openMaterialExpirationWarningMessages(pageScope, warningMessage, record) {
    parentScope = pageScope;
    if (thisScope) {
        thisScope.expirationWarningMessage = warningMessage;
        thisScope.populateData(record);
    }
    angular.element( '#materialExpirationWarningMessagesId' ).modal('show');
}

export default MaterialExpirationWarningMessagesController;
