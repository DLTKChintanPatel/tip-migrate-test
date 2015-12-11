/**
 * Created by cmorton on 12/10/15.
 */
'use strict';
import $log from 'hlog';

class NcReassignService {

    constructor($q,dataService) {
        this.$q = $q;
        this.dataService = dataService;
    }

    get approvalGridConfiguration(){

       return  {
            bindingOptions:{
              dataSource : 'dataSource'
            },
            columns: this.approvalGridColumnDefinitions,
            wordWrapEnabled: true,
            rowAlternationEnabled: true,
            onRowClick: function (selecteditems) {
            // TODO: go somewhere
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                    type: 'localStorage',
                    storageKey: 'approvalListStorage'
            },
            headerFilter: {
                visible: true
            },
            paging: {
                pageSize: 10
            },
            pager: {
                showNavigationButtons: true,
                    allowedPageSizes: [10]
            }
        };
    }

    get approvalGridColumnDefinitions(){
        return [
            {
                alignment: "center",
                dataField: 'group',
                caption: 'Approval Group'
            },{
                alignment: "center",
                dataField: 'description',
                caption: 'Description'
            },{
                alignment: "center",
                dataField: 'escalationEmail',
                caption: 'NC Escalation Email User'
            },{
                alignment: "center",
                dataField: 'busUnit',
                caption: 'Buisiness Unit'
            }
        ];
    }

    get resultGridConfiguration(){
       return {
            bindingOptions:{
                dataSource: 'dataSource'
            },
            columns: this.resultGridColumnDefinitions,
            wordWrapEnabled: true,
            rowAlternationEnabled: true,
            onRowClick: function (selecteditems) {
              // TODO: Go somewhere
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                    type: 'localStorage',
                    storageKey: 'loginQueryStorage'
            },
            headerFilter: {
                visible: true
            },
            paging: {
                pageSize: 10
            },
            pager: {
                showNavigationButtons: true,
                    allowedPageSizes: [10]
            }
        };
    }

    get resultGridColumnDefinitions(){
        return [
            {
                alignment: "center",
                dataField: 'loginId',
                caption: 'Login ID'
            },{
                alignment: "center",
                dataField: 'firstName',
                caption: 'First Name'
            },{
                alignment: "center",
                dataField: 'lastName',
                caption: 'Last Name'
            },{
                alignment: "center",
                dataField: 'telephone',
                caption: 'Telephone'
            },{
                alignment: "center",
                dataField: 'email',
                caption: 'Email'
            }
        ];
    }

    getData(queryData){
        return this.dataService.getNonConformanceReassignPersonOrApprovalGroup(queryData).then(result => {
            let data = result.data;
            $log.info('Got ',data);
            if(angular.equals(queryData.searchItem,0)) {
                return data.findPersonResponse;
            }else{
                return data.findApprGroupResponse;
            }
        });
    }

    static factory($q, dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcReassignService($q, dataService);
    }
}

//NcReassignService.factory.$inject = ['$q', 'dataService'];
export default NcReassignService;
