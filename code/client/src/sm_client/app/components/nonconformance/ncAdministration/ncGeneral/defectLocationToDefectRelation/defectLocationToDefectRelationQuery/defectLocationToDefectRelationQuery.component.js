// LINT_TAG 26385D50DA2EF7BDE8D8D0E1A97B9DAB2D9521C7F80870A324D666E4EADB5576
'use strict';

import template from './defectLocationToDefectRelationQuery.html!text';
import controller from './defectLocationToDefectRelationQuery.controller';

let defectLocationToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default defectLocationToDefectRelationQueryComponent;