'use strict';
class ShowHeaderController {
    constructor() {
        this.name = 'showHeader';
        this.gridDataSourceConfiguration = {
            store: [
                {
                    SerialNumber: 'GE12446',
                    SequenceNumber: 11234,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: '1a',
                    DateStarted: '8/15/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                }
            ]
        };
    }

    get gridConfiguration() {

        let result = {
            dataSource: this.gridDataSourceConfiguration
        };

        return result;
    }
}
export default ShowHeaderController;
