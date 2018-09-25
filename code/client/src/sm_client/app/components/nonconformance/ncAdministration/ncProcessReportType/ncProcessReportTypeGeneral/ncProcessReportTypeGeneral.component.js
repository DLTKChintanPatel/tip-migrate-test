// LINT_TAG A97253A2CEF958BDFD69D8038F61D5F73190CE098E3F7F30A0A5DFBB6BD7B684
'use strict';

import template from './ncProcessReportTypeGeneral.html!text';
import controller from './ncProcessReportTypeGeneral.controller';

let ncProcessReportTypeGeneralComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeGeneralComponent;