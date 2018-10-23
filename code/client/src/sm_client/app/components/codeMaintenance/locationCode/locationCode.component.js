// LINT_TAG 64C02AF586E40A39DB87B4647F818B8A83097FFFB4996188E5798379812446AE
'use strict';
import template from './locationCode.html!text';
import controller from './locationCode.controller';

let locationCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeComponent;
