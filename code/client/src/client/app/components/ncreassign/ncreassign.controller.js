'use strict';
import $log from 'hlog';

class NcreassignController {

	constructor(){
		this.name = 'ncreassign';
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
                }
            ]
        };
    }//end constructor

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
        location.href='#ncclosure';
    }

    onClickResultListOk() {
        $log.info('onClickResultListOk()');
        location.href='#ncclosure';
    }

    onClickResultListCancel(){
        $log.info('onClickResultListCancel()');
        this.queryListTabActive=true;
    }
}


export default NcreassignController;
