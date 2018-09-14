// LINT_TAG 538B1273F2B340770DA3DB18E91EF8AF1E0B54125744F9F0117A7F6B62810779
'use strict';
import template from './designAuthorityList.html!text';
import controller from './designAuthorityList.controller';

let designAuthorityListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityListComponent;
