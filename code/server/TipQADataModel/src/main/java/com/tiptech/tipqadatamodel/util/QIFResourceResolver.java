// LINT_TAG 3894B8440220644CBFD2D0735A5474DD7BEFCA62AF93DF846E33BBC445F2FB2F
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
