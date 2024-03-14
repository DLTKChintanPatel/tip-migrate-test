// LINT_TAG 3A97D79B3E308D38DEDC2E651B73D4145C7917299B281EA5BB1246A63605FD20
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class ConditionalOpGroup extends DomainBase {

    private String name;
    private String query;

    public ConditionalOpGroup() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

}
