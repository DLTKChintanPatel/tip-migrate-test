// LINT_TAG 6B2B110D55B81A7C322258A7992074B31EB32169AA22C7FEB6885F10A936573C
'use strict';
import template from './designAuthorityFormView.html!text';
import controller from './designAuthorityFormView.controller';

let designAuthorityFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityFormViewComponent;
