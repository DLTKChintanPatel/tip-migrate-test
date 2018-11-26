// LINT_TAG DB78378AFC7E905113D098AC16529D3C323CA43DE36756D27ECAF9E68DB5E14F
'use strict';
import template from './stockRoomFormView.html!text';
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
