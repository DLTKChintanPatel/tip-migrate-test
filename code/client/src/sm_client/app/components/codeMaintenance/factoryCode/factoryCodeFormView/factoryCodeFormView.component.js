// LINT_TAG B63AA22C4EEFFC06CA416F25D0100664B037F71FF09D16357CBF894E0E01415A
'use strict';
import template from './factoryCodeFormView.html!text';
import controller from './factoryCodeFormView.controller';

let factoryCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeFormViewComponent;
