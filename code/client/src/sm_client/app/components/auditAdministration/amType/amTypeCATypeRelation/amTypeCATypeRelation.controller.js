// LINT_TAG 3FEBF79FE1FDE5240CB1B20BCD43126E0334EA177D4C91B5E043EA773C1C674B
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class AmTypeCATypeRelationController extends AmTypeController {
	constructor(amTypeCATypeRelationService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
		super("amTypeCATypeRelation", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.parentScope = $scope.$parent.$parent;
		this.amTypeService = amTypeService;
		this.amTypeCATypeRelationService = amTypeCATypeRelationService;
        this.amTypeCATypeRelGridContainer = this.enums.AM_TYPE_CA_TYPE_REL_GRID_CONTAINER;
        this.amTypeCATypeRelGenericName = this.enums.AM_TYPE_CA_TYPE_REL_GRID_GENERIC_NAME;

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypeCATypeRelation tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
		} );

        $scope.$on('AM_TYPE_RECORD_CHANGED', function (event, arg) {
            self.loadData();
		});
		
		this.loadData();
	}

	loadData() {
		this.amTypeCATypeRelationGridConfig = this.getAmTypeCATypeRelationGridConfig(this);
		const params = {
			amType: this.domain.currentSelectedRecord.auditTypeCode,
			businessUnit: this.userData.businessUnit
		}
		this.amTypeCATypeRelationService.getAmTypeToCaTypeList(params).then(data => {
			if (data.message) {
				this.warningMessage = this.vari[0][data.message] || data.message;
				angular.element('#amTypeCATypeWarningModal').modal('show');
			} else {
				if (data.caTypeList) {
					this.domain.amTypeCATypeRelGridData = data.caTypeList;
					this.domain.amTypeCATypeRelGridOriginalData = angular.copy(data.caTypeList);
					if (data.caTypeList.length) {
						this.domain.currentCATypeRelIndex = 0;
						this.domain.currentSelectedCATypeRel = this.domain.amTypeCATypeRelGridData[0];
					}
				} else {
					this.domain.amTypeCATypeRelGridData = [];
				}
			}
		})
	}

    getAmTypeCATypeRelationGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.amTypeCATypeRelationService.getAmTypeCATypeRelationGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.amTypeCATypeRelGridContainer);

            if (this.domain.amTypeCATypeRelGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedCATypeRel;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.amTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.amTypeRowData) {
                        this.domain.currentSelectedCATypeRel = self.amTypeRowData
                        this.domain.currentSelectedCATypeRelOriginalData = angular.copy(this.domain.currentSelectedCATypeRel);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.amTypeCATypeRelGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.amTypeCATypeRelGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedCATypeRel);
                                if(newCurrentRecordIndex === -1) {
                                    self.domain.currentCATypeRelIndex = 0;
                                    self.setRecord(self.domain.amTypeCATypeRelGridResults[self.domain.currentCATypeRelIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });  
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.amTypeCATypeRelGridContainer, self.amTypeCATypeRelGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.amTypeCATypeRelGridContainer, self.amTypeCATypeRelGenericName, self.amTypeCATypeRelationGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
			this.domain.currentSelectedCATypeRel = e.data
			this.domain.currentSelectedCATypeRelOriginalData = angular.copy(this.domain.currentSelectedCATypeRel);
			this.domain.currentCATypeRelIndex = this.domain.amTypeCATypeRelGridResults.indexOf(e.data);
			this.changeSelectedRow();
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amTypeCATypeRelGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedCATypeRel, false);
    }
}


export default AmTypeCATypeRelationController;
