// LINT_TAG 5385B01E266D14E15E067AF65D6C23A68967838B274084151F5C1DAF3E381D57
'use strict';
import template from './keyWord.html!text';
import controller from './keyWordState.controller';

let keyWordComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordComponent;