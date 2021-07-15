// LINT_TAG 15009AEDD2BEB2DE4710E08E2A0A8899AE208B13BD70339DF1508CEC344C61AF
package com.tiptech.tipqaservices.dto.migration;

import java.util.HashSet;
import java.util.Set;

public class ImportTracker {
    private Set<String> importedNodeSet = new HashSet<>();

    public Set<String> getImportedNodeSet() {
        return importedNodeSet;
    }

    public void setImportedNodeSet(Set<String> importedNodeSet) {
        this.importedNodeSet = importedNodeSet;
    }
}
