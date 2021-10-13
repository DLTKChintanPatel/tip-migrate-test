// LINT_TAG F1DD7F45F78991722445C5A83B18466A2C3A683E9E8B5261F394386D20D013BE
'use strict';
import $log from 'hlog';

class motdListService {
    constructor(dataService) {
        $log.info("motdListService");
        this.dataService = dataService;
    }

    getMotdListColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'motdTitle',
                "caption":   lang.MOTD_TITLE
            },
            {
                "alignment": "center",
                "dataField": 'expireDateValue',
                "dataType":  'date',
                "caption":   lang.MOTD_DATE_EXPIRE
            },
            {
                "alignment": "center",
                "dataField": 'readEveryLogin',
                "caption":   lang.MOTD_READ_EVERY_LOGIN
            },
            {
                "alignment": "center",
                "dataField": 'appliesToAc',
                "caption":   lang.APPLIES_TO_AC
            },
            {
                "alignment": "center",
                "dataField": 'appliesToAm',
                "caption":   lang.APPLIES_TO_AM
            },
            {
                "alignment": "center",
                "dataField": 'appliesToCa',
                "caption":   lang.APPLIES_TO_CA
            },
            {
                "alignment": "center",
                "dataField": 'appliesToCh',
                "caption":   lang.APPLIES_TO_CH
            },
            {
                "alignment": "center",
                "dataField": 'appliesToGt',
                "caption":   lang.APPLIES_TO_GT
            },
            {
                "alignment": "center",
                "dataField": 'appliesToIp',
                "caption":   lang.APPLIES_TO_IP
            },
            {
                "alignment": "center",
                "dataField": 'appliesToNc',
                "caption":   lang.APPLIES_TO_NC
            },
            {
                "alignment": "center",
                "dataField": 'appliesToRi',
                "caption":   lang.APPLIES_TO_RI
            },
            {
                "alignment": "center",
                "dataField": 'appliesToSn',
                "caption":   lang.APPLIES_TO_SN
            },
            {
                "alignment": "center",
                "dataField": 'appliesToSpc',
                "caption":   lang.APPLIES_TO_SPC
            },
            {
                "alignment": "center",
                "dataField": 'appliesToSr',
                "caption":   lang.APPLIES_TO_SR
            },
            {
                "alignment": "center",
                "dataField": 'appliesToTm',
                "caption":   lang.APPLIES_TO_TM
            },
            {
                "alignment": "center",
                "dataField": 'appliesToDm',
                "caption":   lang.APPLIES_TO_DM
            },
            {
                "alignment": "center",
                "dataField": 'appliesToDmv',
                "caption":   lang.APPLIES_TO_DMV
            },
            {
                "alignment": "center",
                "dataField": 'appliesToSfe',
                "caption":   lang.APPLIES_TO_SFE
            },
            {
                "alignment": "center",
                "dataField": 'gMotdExt.appliesToApq',
                "caption":   lang.APPLIES_TO_APQ
            },
            {
                "alignment": "center",
                "dataField": 'gMotdExt.appliesToRsk',
                "caption":   lang.APPLIES_TO_RSK
            },
            {
                "alignment": "center",
                "dataField": 'gMotdExt.appliesToFme',
                "caption":   lang.APPLIES_TO_FME
            },
            {
                "alignment": "center",
                "dataField": 'gMotdExt.appliesToCm',
                "caption":   lang.APPLIES_TO_CM
            },
            {
                "alignment": "center",
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    static factory(dataService) {
        return new motdListService(dataService);
    }
}

motdListService.factory.$inject = [ 'dataService' ];

export default motdListService;
