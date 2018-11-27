// LINT_TAG B68553211EE0CC50A1C46A9DD208F71F1303030CF72CEC24D5A6980A59E5C089
'use strict';

import template from './defectToFactoryRelationList.html!text';
import controller from './defectToFactoryRelationList.controller';

let defectToFactoryRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectToFactoryRelationListComponent;