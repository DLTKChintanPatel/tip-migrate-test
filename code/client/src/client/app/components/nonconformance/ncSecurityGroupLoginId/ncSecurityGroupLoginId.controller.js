'use strict';
import $log from 'hlog';

class NcSecurityGroupLoginIdController {
    constructor($state, NCSecurityGroupLoginIdService, $stateParams) {
        this.name = 'ncSecurityGroupLoginId';
        this.$state = $state;
        this.ncData = $stateParams.ncData;
        this.ncSecurityGroupLoginIdService = NCSecurityGroupLoginIdService;
        this.selectedUserId = '';
        this.gridDataSourceConfiguration = {
            store: [
                {
                    LoginId: 'LID12410',
                    FirstNamen: 'Michael',
                    LastName: 'Johnson',
                    Telephone: '800-258-8523',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12445',
                    FirstNamen: 'Shawn',
                    LastName: 'Johnson',
                    Telephone: '(508) 123-1234',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12456',
                    FirstNamen: 'Philip',
                    LastName: 'Johnson',
                    Telephone: '2587413214',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12467',
                    FirstNamen: 'Lonnie',
                    LastName: 'Johnson',
                    Telephone: '',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12489',
                    FirstNamen: 'Calvin',
                    LastName: 'Johnson',
                    Telephone: '',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12488',
                    FirstNamen: 'Andrew',
                    LastName: 'Johnson',
                    Telephone: '',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12487',
                    FirstNamen: 'Lyndon',
                    LastName: 'Johnson',
                    Telephone: '',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12486',
                    FirstNamen: 'Lady Bird',
                    LastName: 'Johnson',
                    Telephone: '',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12425',
                    FirstNamen: 'Magic',
                    LastName: 'Johnson',
                    Telephone: '',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12412',
                    FirstNamen: 'Don',
                    LastName: 'Johnson',
                    Telephone: '',
                    Email: 'Here@there.com'
                },
                {
                    LoginId: 'LID12469',
                    FirstNamen: 'Dwane',
                    LastName: 'Johnson',
                    Telephone: '',
                    Email: 'Here@there.com'
                }
            ]
        };
    }// End of Constructor

    get gridConfiguration() {
        var gridColumns = [
            {
                alignment: "center",
                dataField: 'LoginId'
            }, {
                alignment: "center",
                dataField: 'FirstNamen'
            }, {
                alignment: "center",
                dataField: 'LastName'
            }, {
                alignment: "center",
                dataField: 'Telephone'
            }, {
                alignment: "center",
                dataField: 'Email'
            }
        ];
        let result = {
            dataSource: this.gridDataSourceConfiguration,
            columns: gridColumns,
            selectedRowKeys: [1],
            wordWrapEnabled: true,
            rowAlternationEnabled: true,
            onRowClick: this.onRowClick,
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ncSelectLoginStorage'
            },
            headerFilter: {
                visible: true
            },
            paging: {
                pageSize: 10
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            }
        };

        return result;
    }

    onclickSelectLogin() {
        $log.info('Assigned User: ' + this.selectedUserId);
        if(this.ncData != null){
            this.ncData.loginId = this.selectedUserId;
            this.ncSecurityGroupLoginIdService.saveExistingNonConformance(this.ncData).then(data=>{
                this.$state.go("app.nonconformance.nclist");        
            });
        }
    }

    onRowClick(e) {
        //Somewhere either in the Dev Express or in the transpiling this funciton gets moved to a different level
        // and as such needs to drill back down into the 'vm' to be scoped correctly.
        this.vm.selectedUserId = e.values[0];
        $log.info('Assigned User: ' + this.vm.selectedUserId);
    }
}


export default NcSecurityGroupLoginIdController;
