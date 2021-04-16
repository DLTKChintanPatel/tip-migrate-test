// LINT_TAG BD50801D741AEC11DE9086BEC47185BEF53D987384094A5007478D828239BF8F

'use strict';
import ChPersonOrApprovalGroupController from '../chPersonOrApprovalGroup.controller';
import GridController from '../../../grid/grid.controller';
import $log from 'hlog';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class ChPersonOrApprovalGroupListController extends ChPersonOrApprovalGroupController {
    constructor ( dataService, chPersonOrApprovalGroupDomain, chPersonOrApprovalGroupService, chPersonOrApprovalGroupListService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( 'chPersonOrApprovalGroupList', dataService, chPersonOrApprovalGroupDomain, chPersonOrApprovalGroupService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = chPersonOrApprovalGroupDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.chPersonOrApprovalGroupListService = chPersonOrApprovalGroupListService;
        this.vari = this.dataService.returnLanguage();
        this.chPersonOrApprovalGroupGridContainer = "chPersonOrApprovalGroupGridContainer";
        this.chPersonOrApprovalGroupListGenericName = "chPersonOrApprovalGroupListGenericName";
        this.loadData();

        this.domain.isScreenReadOnly = $stateParams && $stateParams.accessType && $stateParams.accessType == "E";

        $scope.$on( 'tip:logout', () => {
            $log.info( "chPersonOrApprovalGroupList tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        });

        let self = this;
    }

    loadData() {
        if (this.domain.chPersonOrApprovalGroupGridData) {
            this.chPersonOrApprovalGroupGridData = this.domain.chPersonOrApprovalGroupGridData;
        } else {
            this.chPersonOrApprovalGroupGridData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.chPersonOrApprovalGroupGridData.slice(),
            "paginate": false
        });
        this.chPersonOrApprovalGroupListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.domain.queryScreen === 'P'
            ? this.chPersonOrApprovalGroupListService.getPersonListGridColumns(this.vari[0])
            : this.chPersonOrApprovalGroupListService.getApprovalGroupListGridColumns(this.vari[0]);

        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);

            let dataGrid = getGridInstance(self.chPersonOrApprovalGroupGridContainer);

            if (this.domain.chPersonOrApprovalGroupGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.originalGridData = items;
                        });
                }
                dataGrid.selectRows(this.chPersonOrApprovalGroupGridData[0], false);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.chPersonOrApprovalGroupGridContainer, self.chPersonOrApprovalGroupListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.chPersonOrApprovalGroupGridContainer, self.chPersonOrApprovalGroupListGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns);
        };
        return gridConfig;
    }
}

export default ChPersonOrApprovalGroupListController;
