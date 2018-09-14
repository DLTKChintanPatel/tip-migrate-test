// LINT_TAG 3628A6CAAFD441B4BF8551102A9B9426B25D5D961F6E3F20C9FFA6B534021C8B
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

class loginIdListController extends LoginIdController {
    constructor(loginIdListService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginidlist', dataService, loginIdDomain, loginIdListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.loginIdListService = loginIdListService;
        this.parentScope = $scope.$parent.$parent;
        this.loadData();
        var self = this;

        self.result = {};
        $scope.$on( 'tip:logout', () => {
            $log.info("loginIdList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }

    loadData() {
        if(this.domain.loginIdGridData) {
            this.loginIdGridData = this.domain.loginIdGridData;
        } else {
            this.loginIdGridData = [{"loginId":15,"businessUnit":"ZSX","firstName":"Katarina","lastName":"Kessler","defaultBusinessUnit":"KWD","deptNumber":777,"supervisor":"Hugh Bartell","inspectionStamp":"DSE","restrictAccessToCustomer":false,"customerName":"Shawn Zboncak","dateLastLoggedIn":1532516657962,"failedLoginCount":4,"forceChangeNextLogin":false,"partBuyer":"Katarina Gaylord","partPlanner":"Frances Sanford"},{"loginId":468,"businessUnit":"YDI","firstName":"Vivian","lastName":"Aufderhar","defaultBusinessUnit":"ZBA","deptNumber":220,"supervisor":"Nelson Reynolds","inspectionStamp":"NSM","restrictAccessToCustomer":false,"customerName":"Woodrow Larkin","dateLastLoggedIn":1535646248004,"failedLoginCount":1,"forceChangeNextLogin":true,"partBuyer":"Claude Kirlin","partPlanner":"Lurline Howe"},{"loginId":278,"businessUnit":"KMV","firstName":"Westley","lastName":"Hettinger","defaultBusinessUnit":"PJP","deptNumber":694,"supervisor":"Nasir Watsica","inspectionStamp":"ARH","restrictAccessToCustomer":false,"customerName":"Vicente Upton","dateLastLoggedIn":1518084709790,"failedLoginCount":10,"forceChangeNextLogin":true,"partBuyer":"Woodrow King","partPlanner":"Clinton Crist"},{"loginId":684,"businessUnit":"JSU","firstName":"Monte","lastName":"Buckridge","defaultBusinessUnit":"SGN","deptNumber":610,"supervisor":"Cooper Herzog","inspectionStamp":"YLX","restrictAccessToCustomer":false,"customerName":"Amely Metz","dateLastLoggedIn":1525700002903,"failedLoginCount":1,"forceChangeNextLogin":false,"partBuyer":"Aryanna Ritchie","partPlanner":"Jordy Terry"},{"loginId":515,"businessUnit":"WYG","firstName":"Edna","lastName":"Weissnat","defaultBusinessUnit":"PSM","deptNumber":323,"supervisor":"Casper Kovacek","inspectionStamp":"LPD","restrictAccessToCustomer":false,"customerName":"Thaddeus Pouros","dateLastLoggedIn":1531161048928,"failedLoginCount":1,"forceChangeNextLogin":false,"partBuyer":"Clifton Rau","partPlanner":"Johnathan Beer"},{"loginId":888,"businessUnit":"NMU","firstName":"Lauretta","lastName":"Reilly","defaultBusinessUnit":"MLB","deptNumber":206,"supervisor":"Keyshawn Kihn","inspectionStamp":"ERO","restrictAccessToCustomer":false,"customerName":"Otha Beahan","dateLastLoggedIn":1517401552401,"failedLoginCount":2,"forceChangeNextLogin":false,"partBuyer":"Liana Waelchi","partPlanner":"Reyna Daniel"},{"loginId":70,"businessUnit":"ZHJ","firstName":"Jadon","lastName":"Okuneva","defaultBusinessUnit":"HDI","deptNumber":259,"supervisor":"Nya Wilkinson","inspectionStamp":"NVX","restrictAccessToCustomer":true,"customerName":"Bruce Okuneva","dateLastLoggedIn":1520670178882,"failedLoginCount":9,"forceChangeNextLogin":false,"partBuyer":"Marshall Williamson","partPlanner":"Rylee Macejkovic"},{"loginId":177,"businessUnit":"KJP","firstName":"Phoebe","lastName":"Roob","defaultBusinessUnit":"SNB","deptNumber":277,"supervisor":"Helga Schneider","inspectionStamp":"FVF","restrictAccessToCustomer":false,"customerName":"Elwin Wiza","dateLastLoggedIn":1528750456778,"failedLoginCount":9,"forceChangeNextLogin":false,"partBuyer":"Margot Wisozk","partPlanner":"Lawrence Harris"},{"loginId":776,"businessUnit":"ZRB","firstName":"Gudrun","lastName":"Stark","defaultBusinessUnit":"HSG","deptNumber":271,"supervisor":"Derek Cummerata","inspectionStamp":"CYX","restrictAccessToCustomer":true,"customerName":"Cesar Ferry","dateLastLoggedIn":1511686696680,"failedLoginCount":9,"forceChangeNextLogin":true,"partBuyer":"Pattie Halvorson","partPlanner":"Taylor Gutmann"},{"loginId":875,"businessUnit":"PWE","firstName":"Santino","lastName":"Hermann","defaultBusinessUnit":"TXC","deptNumber":818,"supervisor":"Treva Hoppe","inspectionStamp":"LZL","restrictAccessToCustomer":true,"customerName":"Dorthy Cremin","dateLastLoggedIn":1533132131815,"failedLoginCount":9,"forceChangeNextLogin":false,"partBuyer":"Arjun Prosacco","partPlanner":"Hank Herzog"},{"loginId":194,"businessUnit":"ZHF","firstName":"Rodolfo","lastName":"Eichmann","defaultBusinessUnit":"EHC","deptNumber":886,"supervisor":"Cody Sporer","inspectionStamp":"ZFS","restrictAccessToCustomer":true,"customerName":"Watson Kerluke","dateLastLoggedIn":1524823286865,"failedLoginCount":9,"forceChangeNextLogin":true,"partBuyer":"Serenity Farrell","partPlanner":"Keith Hintz"},{"loginId":456,"businessUnit":"WNS","firstName":"Jett","lastName":"Runte","defaultBusinessUnit":"NWO","deptNumber":983,"supervisor":"Julianne Abshire","inspectionStamp":"OLJ","restrictAccessToCustomer":true,"customerName":"Shakira Walsh","dateLastLoggedIn":1517921581761,"failedLoginCount":1,"forceChangeNextLogin":true,"partBuyer":"Monica Marvin","partPlanner":"Betty Reilly"},{"loginId":353,"businessUnit":"KNX","firstName":"Cleve","lastName":"Heidenreich","defaultBusinessUnit":"EKP","deptNumber":28,"supervisor":"Marc Turner","inspectionStamp":"SVM","restrictAccessToCustomer":false,"customerName":"Eloy Welch","dateLastLoggedIn":1513283979408,"failedLoginCount":7,"forceChangeNextLogin":true,"partBuyer":"Alysha Crist","partPlanner":"Brent White"},{"loginId":592,"businessUnit":"PNX","firstName":"Hillard","lastName":"Roberts","defaultBusinessUnit":"QPN","deptNumber":532,"supervisor":"Rosa Toy","inspectionStamp":"AWP","restrictAccessToCustomer":true,"customerName":"Meredith Zboncak","dateLastLoggedIn":1521393141951,"failedLoginCount":5,"forceChangeNextLogin":true,"partBuyer":"Garrett Pouros","partPlanner":"Holden Strosin"},{"loginId":136,"businessUnit":"DSG","firstName":"Colt","lastName":"Willms","defaultBusinessUnit":"IRB","deptNumber":646,"supervisor":"Aurore Denesik","inspectionStamp":"TDE","restrictAccessToCustomer":false,"customerName":"Vita Dooley","dateLastLoggedIn":1519120905353,"failedLoginCount":8,"forceChangeNextLogin":false,"partBuyer":"Gene Armstrong","partPlanner":"Walton Romaguera"}];
        }
        this.loginIdGridData.forEach(row => {
            if(!row.hasOwnProperty('selected')) {
                row.selected = false
            }
        })
        this.loginIdListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.loginIdListGridContainer);

            if(this.domain.loginIdGridData.length > 0){
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedLoginIdRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.loginIdRowData = e.component.getSelectedRowsData(0)[0];
                    if(self.loginIdRowData){
                        this.domain.currentSelectedLoginIdRecord = self.loginIdRowData
                    }
                } else if ( lastSelectedRow ){
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter: null);
                self.mapSource.sort(sortOptions ? sortOptions:null);

                self.domain.currentLoginIdGridResults = self.mapSource.store()._array;

                if (filter || sortOptions){
                    self.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self.domain.currentLoginIdGridResults = items;
                        if(!self.domain.firstLoad){
                            self.domain.currentRecordIndex = 0;
                            self.setRecord(( self.domain.currentLoginIdGridResults[self.domain.currentRecordIndex]));
                            self.changeSelectedRow();
                        }
                        else{
                            self.domain.firstLoad = false;
                        }
                    });
                }
            }
        }

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);

        }

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.currentSelectedLoginIdRecord = e.data
            this.domain.currentRecordIndex = this.domain.currentLoginIdGridResults.indexOf(e.data);
            this.$state.go("app.accesscontrol.loginid.loginiddetails");
        }

        gridConfig.onCellClick = e => {
            e.data.selected = !e.data.selected;
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdListGridContainer, self.loginIdListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdListGridContainer, self.loginIdListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        }

        return gridConfig;
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.loginIdListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedLoginIdRecord, false);
    }

}

export default loginIdListController;
