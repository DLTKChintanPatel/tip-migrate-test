// LINT_TAG ECDC01BE6E62C6BEB16163BEA201C7725D2A19FFA73F2CA10133374D4F69BED1
'use strict';
import template from './caTypeRelApprovalGroup.html!text';
import controller from './caTypeRelApprovalGroup.controller';

let caTypeRelApprovalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelApprovalGroupComponent;