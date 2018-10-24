// LINT_TAG C68B93B43321262F0BB4C8C4BC7334A9B38BA1D8E9332BC3ADDDFFCE19E4A29C
'use strict';
import template from './factoryCode.html!text';
import controller from './factoryCode.controller';

let factoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeComponent;
