'use strict';
import $log from 'hlog';

class NcreassignController {
	constructor(){
		this.name = 'ncreassign';
        this.searchContent="person";
        this.currentlyAssignedTo="Santa";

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
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                },
                {
                    loginId: 'swhite',
                    firstName: 'Snow',
                    lastName: 'White',
                    telephone: '1-800-223-2775',
                    email: 'swhite@fairydust.us'
                }
            ]
        };
    }

    get gridConfiguration() {

        var gridColumns = [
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
            rowClick: function (selecteditems) {
                location.href = '#';
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'storage'
            },
            headerFilter: {
                visible: true
            },
            paging: {
                pageSize: 8
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            }
        };

        return result;
    }
}


export default NcreassignController;
