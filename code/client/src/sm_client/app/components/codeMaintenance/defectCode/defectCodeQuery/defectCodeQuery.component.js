// LINT_TAG 8A0AA56592BE5A4594CAC11E0A9001CFF6D7477DCBECB5C41FED66D710A2D504
'use strict';
import template from './defectCodeQuery.html!text';
import controller from './defectCodeQuery.controller';

let defectCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeQueryComponent;
