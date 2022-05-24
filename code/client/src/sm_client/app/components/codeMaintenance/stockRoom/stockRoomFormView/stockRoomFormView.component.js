// LINT_TAG E898B7555706508B66F32A46A5662D7986AADFF9D2BFFAB9D0EB19A48AEDD5D2
'use strict';
import template from './stockRoomFormView.html-modified.js';
import controller from './stockRoomFormView.controller';

let stockRoomFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomFormViewComponent;
