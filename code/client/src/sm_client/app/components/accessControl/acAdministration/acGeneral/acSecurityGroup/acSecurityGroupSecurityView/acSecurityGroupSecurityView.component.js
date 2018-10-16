// LINT_TAG 831A771A0D7DBC73DA89763425C9595BDBB1F40B1B8CFDBB8A5569699DA84D34
'use strict';

import template from './acSecurityGroupSecurityView.html!text';
import controller from './acSecurityGroupSecurityView.controller';

let acSecurityGroupSecurityViewComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupSecurityViewComponent;