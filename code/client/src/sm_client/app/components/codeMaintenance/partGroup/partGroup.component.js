// LINT_TAG F28BE6E5C332B41FADF1B98C0A8C36B4EF246B2CFB2159690027EF0E17C7DCC7
'use strict';
import template from './partGroup.html!text';
import controller from './partGroup.controller';

let partGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupComponent;
