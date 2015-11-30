'use strict';
import $log from 'hlog';

$log.debug('Begin of NclistingController');
class NclistingController {
	constructor(){
        $log.debug('Constructor NC Main Listing ');
		this.name = 'nclisting';
        this.hidden = true;

        this.gridDataSourceConfiguration = {
            store: [
                {
                    SerialNumber: 'GE12446',
                    NCNumber: 11234,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: 1,
                    DateStarted: '8/15/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12447',
                    NCNumber: 11235,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: 2,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12448',
                    NCNumber: 11236,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: 3,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '34f778',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12449',
                    NCNumber: 11237,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: 4,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12450',
                    NCNumber: 11238,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '24f5',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12451',
                    NCNumber: 11239,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 2,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12452',
                    NCNumber: 11240,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 3,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: 'ghj5644',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12453',
                    NCNumber: 11241,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 4,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '6deg',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12454',
                    NCNumber: 11242,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 5,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '345df',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12455',
                    NCNumber: 11243,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 6,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '345345d',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12456',
                    NCNumber: 11244,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 3,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '124',
                    Description: 'Some Description'
                }
            ]
        };
    }

    get gridConfiguration() {

  var gridColumns = [
            {
                alignment: "center",
                dataField: 'SerialNumber'
            },{
                alignment: "center",
                dataField: 'NCNumber'
            },{
                alignment: "center",
                dataField: 'Status'
            },{
                alignment: "center",
                dataField: 'Operation'
            },{
                alignment: "center",
                dataField: 'StepOrder'
            },{
                alignment: "center",
                dataField: 'SubStepOrder'
            },{
                alignment: "center",
                dataField: 'DateStarted'
            },{
                alignment: "center",
                dataField: 'StartedBy'
            },{
                alignment: "center",
                dataField: 'DateCompleted'
            },{
                alignment: "center",
                dataField: 'CompletedBy'
            }
        ];
        let result = {
            dataSource: this.gridDataSourceConfiguration,
            columns: gridColumns,
            wordWrapEnabled: true,
            rowAlternationEnabled: true,
            rowClick: function (selecteditems) {
                location.href = '#nctaskplanscreen';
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
    }// End of Constructor

    navToIpInspectionDetail() {
        location.href = "#nctaskplanscreen";
    }
    
    navToCreateNC() {
		$log.debug('Nave to Create NC Onclick');
		location.href = '#ncserialcreate';
	}

}

$log.debug('End of NclistingController');
export default NclistingController;
