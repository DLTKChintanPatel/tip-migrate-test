// LINT_TAG 4059944E911EE769F7AA9294461CEAC6F829579F04DF4F79D3DF1240A93795EC
'use strict';
import template from './tmEscalationList.html!text';
import controller from './tmEscalationList.controller';

let tmEscalationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationListComponent;
