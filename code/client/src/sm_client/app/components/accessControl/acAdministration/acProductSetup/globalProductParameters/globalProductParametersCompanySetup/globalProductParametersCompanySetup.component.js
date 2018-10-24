// LINT_TAG CA5F0258D0FADAFAC419189FDF1505815EE8844066668B3D1AE32E2A85928D5B
'use strict';

import template from './globalProductParametersCompanySetup.html!text';
import controller from './globalProductParametersCompanySetup.controller';

let globalProductParametersCompanySetupComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default globalProductParametersCompanySetupComponent;