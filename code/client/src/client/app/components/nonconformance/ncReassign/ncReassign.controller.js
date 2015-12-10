'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcReassignController extends NonConformanceController{
    constructor(userService, $state) {
        super('ncReassign',userService, $state);

        this.searchContent="person";
        this.currentlyAssignedTo="Santa";

        this.queryListTabActive=true;
        this.resultListTabActive=false;

        this.gridDataSourceConfiguration = {
            store: [
                {
                    loginId: 'sclause',
                    firstName: 'Santa',
                    lastName: 'Clauze',
                    telephone: '1-800-438-2727',
                    email: 'sclause@northpole.com'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite1',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite2',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite3',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite10',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite4',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite5',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite6',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite7',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite8',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite9',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite6',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite7',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite8',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite9',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                }
            ]
        };

        this.gridDataSourceApproval = {
            store: [
                {
                    group: 'sclause',
                    description: 'elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'
                },
                {
                    group: 'sclause2',
                    description: 'MORE elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'
                },
                {
                    group: 'sclause3',
                    description: 'some elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'                },
                {
                    group: 'sclause4',
                    description: 'Lotsa elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'                },
                {
                    group: 'sclause5',
                    description: 'Other',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Freezers'
                },
                {
                    group: 'The Group',
                    description: 'elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Freezers'
                },
                {
                    group: 'The Group2',
                    description: 'elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Washing Machines'
                },
                {
                    group: 'sclThe Groupause',
                    description: 'elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'
                },
                {
                    group: 'The Group3',
                    description: 'elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'
                },
                {
                    group: 'The Group4',
                    description: 'elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'
                },
                {
                    group: 'Another Group',
                    description: 'elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'
                },
                {
                    group: 'And Another Group',
                    description: 'elves',
                    escalationEmail: 'sclause@northpole.com',
                    busUnit: 'Fridges'
                }
            ]
        };
    }

    get gridConfigApproval() {

        let gridColumns = [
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
        let result = {
            dataSource: this.gridDataSourceApproval,
            columns: gridColumns,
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

        return result;
    }

    get gridConfiguration() {

        let gridColumns = [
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
        let result = {
            dataSource: this.gridDataSourceConfiguration,
            columns: gridColumns,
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

        return result;
    }//end get gridconfiguration

    onClickQueryOk() {
        $log.info('onClickQueryOk()');
        this.resultListTabActive=true;
    }

    onClickQueryCancel(){
        $log.info('onClickQueryCancel()');
        this.$state.go("app.nonconformance.ncclosure");
    }

    onClickResultListOk() {
        $log.info('onClickResultListOk()');
        this.$state.go("app.nonconformance.ncclosure");
    }

    onClickResultListCancel(){
        $log.info('onClickResultListCancel()');
        this.queryListTabActive=true;
    }

    onClickSearchOnPerson(){
        $log.info('onClickSearchOnPerson()');
        angular.element('#gridContainer').dxDataGrid(this.gridConfiguration);
    }

    onClickSearchOnGroup(){
        $log.info('onClickSearchOnGroup()');
        angular.element('#gridContainer').dxDataGrid(this.gridConfigApproval);
    }

}


export default NcReassignController;
