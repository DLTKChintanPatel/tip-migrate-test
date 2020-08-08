// LINT_TAG F6998D76FF9BBDBB6609E70630025813B32BFB2B746277FEE2CA764EA4748758
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.dao.QIFResourceInput;
import org.w3c.dom.ls.LSInput;
import org.w3c.dom.ls.LSResourceResolver;
import java.io.InputStream;

public abstract class QIFResourceResolver implements LSResourceResolver {

    public LSInput resolverResource(String type, String namespaceURI, String publicId, String systemId, String baseURI) {
        InputStream resourceAsStream = this.getClass().getClassLoader()
                .getResourceAsStream(systemId);
        return new QIFResourceInput(publicId, systemId, resourceAsStream);
    }
}
