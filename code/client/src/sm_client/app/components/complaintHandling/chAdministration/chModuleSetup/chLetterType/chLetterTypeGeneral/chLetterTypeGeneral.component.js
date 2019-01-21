// LINT_TAG 13667847A9DB1B4C2A949A9C473C092926F39601B98830DFD09D26D31381E4CE
'use strict';
import template from './chLetterTypeGeneral.html!text';
import controller from './chLetterTypeGeneral.controller';

let chLetterTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeGeneralComponent;
