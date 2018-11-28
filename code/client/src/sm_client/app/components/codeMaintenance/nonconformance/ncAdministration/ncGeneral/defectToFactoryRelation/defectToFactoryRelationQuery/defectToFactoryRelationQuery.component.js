// LINT_TAG BADA56027FC93365F1211CDD64AA3F67021C3044F0F2BCB4D8517522E011F14
'use strict';

import template from './defectToFactoryRelationQuery.html!text';
import controller from './defectToFactoryRelationQuery.controller';

let defectToFactoryRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectToFactoryRelationQueryComponent;