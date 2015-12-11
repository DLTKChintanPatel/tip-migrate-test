/**
 * Created by cmorton on 12/10/15.
 */

class NcReassignService {

    constructor($q,dataService) {
        this.$q = $q;
        this.dataService = dataService;
    }

    get approvalGridConfiguration(){

       return  {
            columns: this.getApprovalGridColumnDefinitions(),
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

            columns: this.getResultGridColumnDefinitions(),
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
/*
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
    */

    static factory($q, dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcReassignService($q, dataService);
    }
}

//NcReassignService.factory.$inject = ['$q', 'dataService'];
export default NcReassignService;
