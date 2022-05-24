// LINT_TAG 1BD25730A149DCA47B4A7A3CDAF92F847E1277099FDC12DDCF4D3D86AD920694
'use strict';

import template from './titleOccupationList.html-modified.js';
import controller from './titleOccupationList.controller';

let titleOccupationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default titleOccupationListComponent;
