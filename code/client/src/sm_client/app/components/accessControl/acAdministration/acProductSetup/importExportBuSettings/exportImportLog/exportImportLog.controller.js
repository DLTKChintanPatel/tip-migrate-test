// LINT_TAG 11B61C83BFF69F5AE265D7F1BA44AFAEA59F9ABF93C646656FFD3DB873231862
'use strict';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance} from '../../../../../grid/grid.controller';
import Enums from '../../../../../common/enums';

const ModalId = "exportImportLogModal";

class ExportImportLogController {
    constructor(exportImportLogService, dataService, $scope, messageDialogBoxService, $timeout) {
        this.dataService = dataService;
        this.scope = $scope;
        this.queryData = {};
        this.exportImportLogList = [];
        this.exportImportLogService = exportImportLogService;
        this.userData = this.dataService.getUser().getUserData();
        this.enums = new Enums();
        this.gridContainer = this.enums.EXPORT_IMPORT_LOG_GRID_CONTAINER;
        this.messageDialogBoxService = messageDialogBoxService;
        this.modalActive = false;
        this.$timeout = $timeout;
        this.$onInit = () => {
            if(this.onContentReady) {
                this.onContentReady({exportImportLogScope: this});
            }
        }
    }

    initialize() {
        this.customStore = new DevExpress.data.CustomStore({
            "key":  "gexportImportLogPk",
            "load": (loadOptions) => {
                let params = {};
                if (loadOptions.skip) {
                    params.skipRows = loadOptions.skip;
                }
                if (loadOptions.take) {
                    params.takeRows = loadOptions.take;
                }
                if (!this.userData) {
                    return Promise.resolve({
                        "data":       [],
                        "totalCount": 0
                    });
                }
                if (loadOptions.requireTotalCount) { // force load
                    params.requireTotalCount = true;
                    params = {
                        ...params,
                        "businessUnit": this.userData.businessUnit,
                    };
                    return this.exportImportLogService.getExportImportLogs(params)
                        .then( (data) => {
                            if (data.message) {
                                this.showWarningMessage(data.message);
                                return Promise.resolve({
                                    "data":       [],
                                    "totalCount": 0
                                });
                            }
                            return {
                                "data":       data.logs,
                                "totalCount": data.totalCount
                            };
                        })
                        .catch(err => {
                            console.log(err);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        });
                } else {
                    this.refreshLogs();
                }
            }
        });
        this.gridLogConfig = this.getGridConfigs();
        this.modalActive = true;
        this.showModal();
        this.setModalHideListener();
    }

    refreshLogs() {
        getGridInstance(this.gridContainer).refresh();
    }

    setModalHideListener() {
        $("#" + ModalId).on("hide.bs.modal", () => {
            this.modalActive = false;
            this.$timeout(() => {}, 0);
            $("#" + ModalId).off('hide.bs.modal')
        });
    }

    getGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.bindingOptions = {};
        gridConfig.columns = this.exportImportLogService.getLogGridColumns(this.lang);
        gridConfig.dataSource = this.customStore;
        gridConfig.remoteOperations = {
            "paging": true
        };
        gridConfig.scrolling = {
            "mode": 'none'
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 100
        };
        gridConfig.pager = {
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 100, 300, 500, 1000, 3000 ],
            "showInfo":             true
        };
        return gridConfig;
    }

    showModal() {
        $("#" + ModalId).modal('show');
    }
}

export function openExportImportLogs(directiveScope) {
    directiveScope.initialize();
}

export default ExportImportLogController;
