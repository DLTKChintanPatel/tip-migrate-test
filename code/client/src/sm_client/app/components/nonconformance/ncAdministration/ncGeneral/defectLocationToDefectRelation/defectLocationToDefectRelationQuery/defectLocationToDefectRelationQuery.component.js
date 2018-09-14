// LINT_TAG F3628CF6776A615B33F50C42A8DA736FF93145ED9B622A11A9575F1C4D8F4ED9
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