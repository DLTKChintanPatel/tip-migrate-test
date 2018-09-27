// LINT_TAG 4AEA4514D110E3D43691B1654A769988729F7C88E7D55E150DF08B1F0FC43F76
'use strict';

import template from './ncProcessReportTypeBody.html!text';
import controller from './ncProcessReportTypeBody.controller';

let ncProcessReportTypeBodyComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeBodyComponent;