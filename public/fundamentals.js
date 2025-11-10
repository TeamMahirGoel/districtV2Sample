// Function to Generate Random Alpha Numeric IDs
function alphaId(n) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const result = [];
    const charsLength = chars.length;
    const maxValidByte = 256 - (256 % charsLength);

    const cryptoObj = window.crypto || self.crypto; // works in both window and workers

    while (result.length < n) {
        const bytes = new Uint8Array(n - result.length);
        cryptoObj.getRandomValues(bytes);

        for (let i = 0; i < bytes.length; i++) {
            if (bytes[i] < maxValidByte) {
                result.push(chars[bytes[i] % charsLength]);
            }
        }
    }

    return result.join('');
}

function createText(...configs) {
    // Merge configs left → right (later ones override earlier)
    const merged = Object.assign({}, ...configs);

    const {
        tag = 'p',
        id = alphaId(6),
        textContent = 'This is a Text Element',
        style = {}
    } = merged;

    const el = document.createElement(tag);
    el.id = id;

    const defaultStyle = {
        display: "block",
        alignSelf: "auto",
        flexGrow: "0",
        flexShrink: "0",
        flexBasis: "auto",
        position: "static",
        top: "auto",
        bottom: "auto",
        left: "auto",
        right: "auto",
        zIndex: "auto",
        marginTop: "0px",
        marginBottom: "0px",
        marginLeft: "0px",
        marginRight: "0px",
        paddingTop: "0px",
        paddingBottom: "0px",
        paddingLeft: "0px",
        paddingRight: "0px",
        boxSizing: "border-box",
        cursor: "auto",
        pointerEvents: "auto",
        userSelect: "text",
        color: "#2f2f2f",
        fontFamily: "Typold Bold",
        fontSize: "18px",
        fontWeight: "400",
        lineHeight: "1.4",
        letterSpacing: "-0.4px",
        textAlign: "left",
        textDecorationLine: "none",
        textDecorationStyle: "solid",
        textDecorationColor: "#f3f3f3",
        textDecorationThickness: "2px",
        textWrapMode: "wrap",
        textWrapStyle: "pretty",
        whiteSpaceCollapse: "collapse",
        overflowWrap: "normal",
        textOverflow: "ellipsis"
    };

    Object.assign(el.style, defaultStyle, ...configs.map(c => c.style || {}));
    el.textContent = textContent;

    return el;
}

function createCard(...configs) {
    // Merge all configs — later ones override earlier
    const merged = Object.assign({}, ...configs);

    const {
        id = alphaId(6),
        tag = 'div',
        children = [],
        style = {}
    } = merged;

    const el = document.createElement(tag);
    el.id = id;

    // Default style
    const defaultStyle = {
        // Flex Parent
        display: "flex",
        flexDirection: "column",
        flexWrap: "wrap",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        alignContent: "flex-start",
        columnGap: "6px",
        rowGap: "6px",

        // Flex Self
        alignSelf: "flex-start",
        flexGrow: "1",
        flexShrink: "0",
        flexBasis: "auto",

        // Position
        position: "static",
        top: "auto",
        bottom: "auto",
        left: "auto",
        right: "auto",
        zIndex: "auto",

        // Overflow
        overflowX: "hidden",
        overflowY: "hidden",
        scrollSnapAlign: "start",

        // Dimensions
        width: "auto",
        height: "auto",
        maxHeight: "none",
        minHeight: "0",
        maxWidth: "none",
        minWidth: "0",

        // Margin
        marginTop: "0px",
        marginBottom: "0px",
        marginLeft: "0px",
        marginRight: "0px",

        // Padding
        paddingTop: "0px",
        paddingBottom: "0px",
        paddingLeft: "0px",
        paddingRight: "0px",

        // Box Model
        boxSizing: "border-box",

        // Border
        borderBottomStyle: "solid",
        borderTopStyle: "solid",
        borderLeftStyle: "solid",
        borderRightStyle: "solid",

        borderBottomWidth: "2px",
        borderTopWidth: "2px",
        borderLeftWidth: "2px",
        borderRightWidth: "2px",

        borderBottomColor: "#2e2e2e",
        borderTopColor: "#2e2e2e",
        borderLeftColor: "#2e2e2e",
        borderRightColor: "#2e2e2e",

        borderTopLeftRadius: "var(--radius-sm)",
        borderTopRightRadius: "var(--radius-sm)",
        borderBottomLeftRadius: "var(--radius-sm)",
        borderBottomRightRadius: "var(--radius-sm)",

        // Background
        backgroundColor: "#fafafa",

        // Interaction
        cursor: "pointer",
        pointerEvents: "auto",
        userSelect: "none"
    };

    // Merge styles across all config layers
    Object.assign(el.style, defaultStyle, ...configs.map(c => c.style || {}));

    // Append children robustly
    for (const child of children) {
        if (child instanceof Node) el.appendChild(child);
        else if (typeof child === 'string') el.appendChild(document.createTextNode(child));
    }

    return el;
}

function createRepeater(...configs) {
    // Merge all configuration layers (later overrides earlier)
    const merged = Object.assign({}, ...configs);

    const {
        id = alphaId(6),
        tag = 'div',
        children = [],
        style = {}
    } = merged;

    const el = document.createElement(tag);
    el.id = id;

    // Default repeater styles
    const defaultStyle = {
        // Flex Parent
        display: "flex",
        flexDirection: "column",
        flexWrap: "nowrap",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        alignContent: "flex-start",
        columnGap: "6px",
        rowGap: "6px",

        // Flex Self
        alignSelf: "flex-start",
        flexGrow: "1",
        flexShrink: "0",
        flexBasis: "auto",

        // Position
        position: "static",
        top: "auto",
        bottom: "auto",
        left: "auto",
        right: "auto",
        zIndex: "auto",

        // Overflow
        overflowX: "auto",
        overflowY: "hidden",

        // Scroll
        scrollBehavior: "smooth",
        scrollSnapType: "x proximity",
        scrollPaddingTop: "0px",
        scrollPaddingBottom: "0px",
        scrollPaddingLeft: "0px",
        scrollPaddingRight: "0px",
        scrollSnapAlign: "start",

        // Dimensions
        width: "100%",
        height: "auto",
        maxHeight: "none",
        minHeight: "0",
        maxWidth: "none",
        minWidth: "0",

        // Margin
        marginTop: "0px",
        marginBottom: "0px",
        marginLeft: "0px",
        marginRight: "0px",

        // Padding
        paddingTop: "0px",
        paddingBottom: "0px",
        paddingLeft: "0px",
        paddingRight: "0px",

        // Box Model
        boxSizing: "border-box",

        // Border
        borderBottomStyle: "solid",
        borderTopStyle: "solid",
        borderLeftStyle: "solid",
        borderRightStyle: "solid",
        borderBottomWidth: "2px",
        borderTopWidth: "2px",
        borderLeftWidth: "2px",
        borderRightWidth: "2px",
        borderBottomColor: "#2e2e2e",
        borderTopColor: "#2e2e2e",
        borderLeftColor: "#2e2e2e",
        borderRightColor: "#2e2e2e",
        borderTopLeftRadius: "12px / 12px",
        borderTopRightRadius: "12px / 12px",
        borderBottomLeftRadius: "12px / 12px",
        borderBottomRightRadius: "12px / 12px",

        // Background
        backgroundColor: "#fafafa",

        // Interaction
        cursor: "pointer",
        pointerEvents: "auto",
        userSelect: "none"
    };

    // Merge layered styles
    Object.assign(el.style, defaultStyle, ...configs.map(c => c.style || {}));

    // Append children robustly
    for (const child of children) {
        if (child instanceof Node) el.appendChild(child);
        else if (typeof child === 'string') el.appendChild(document.createTextNode(child));
    }

    return el;
}

function createDiv(...configs) {
    // Merge all config layers (later overrides earlier)
    const merged = Object.assign({}, ...configs);

    const {
        id = alphaId(6),
        tag = 'div',
        children = [],
        style = {}
    } = merged;

    const el = document.createElement(tag);
    el.id = id;

    // Default styles
    const defaultStyle = {
        // Flex Parent
        display: "flex",
        flexDirection: "column",
        flexWrap: "wrap",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        alignContent: "flex-start",
        columnGap: "6px",
        rowGap: "6px",

        // Flex Self
        alignSelf: "flex-start",
        flexGrow: "1",
        flexShrink: "0",
        flexBasis: "auto",

        // Position
        position: "static",
        top: "auto",
        bottom: "auto",
        left: "auto",
        right: "auto",
        zIndex: "auto",

        // Overflow
        overflowX: "hidden",
        overflowY: "hidden",

        // Scroll
        scrollSnapAlign: "start",

        // Dimensions
        width: "auto",
        height: "auto",
        maxHeight: "none",
        minHeight: "0",
        maxWidth: "none",
        minWidth: "0",

        // Margin
        marginTop: "0px",
        marginBottom: "0px",
        marginLeft: "0px",
        marginRight: "0px",

        // Padding
        paddingTop: "0px",
        paddingBottom: "0px",
        paddingLeft: "0px",
        paddingRight: "0px",

        // Box Model
        boxSizing: "border-box",

        // Border
        borderBottomStyle: "solid",
        borderTopStyle: "solid",
        borderLeftStyle: "solid",
        borderRightStyle: "solid",
        borderBottomWidth: "2px",
        borderTopWidth: "2px",
        borderLeftWidth: "2px",
        borderRightWidth: "2px",
        borderBottomColor: "#2e2e2e",
        borderTopColor: "#2e2e2e",
        borderLeftColor: "#2e2e2e",
        borderRightColor: "#2e2e2e",
        borderTopLeftRadius: "12px / 12px",
        borderTopRightRadius: "12px / 12px",
        borderBottomLeftRadius: "12px / 12px",
        borderBottomRightRadius: "12px / 12px",

        // Background
        backgroundColor: "#fafafa",

        // Interaction
        cursor: "pointer",
        pointerEvents: "auto",
        userSelect: "none"
    };

    // Merge layered styles
    Object.assign(el.style, defaultStyle, ...configs.map(c => c.style || {}));

    // Append children
    for (const child of children) {
        if (child instanceof Node) el.appendChild(child);
        else if (typeof child === "string") el.appendChild(document.createTextNode(child));
    }

    return el;
}

function createView(...configs) {
    // Merge all config layers — later overrides earlier
    const merged = Object.assign({}, ...configs);

    const {
        id = alphaId(6),
        tag = 'div',
        children = [],
        style = {}
    } = merged;

    const el = document.createElement(tag);
    el.id = id;

    // Default styles
    const defaultStyle = {
        // Position
        position: "absolute",
        top: "0",
        bottom: "0",
        left: "0",
        right: "0",

        // Flex Parent
        display: "flex",
        flexDirection: "column",
        flexWrap: "nowrap",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        alignContent: "flex-start",
        columnGap: "0px",
        rowGap: "0px",

        // Flex Self
        alignSelf: "flex-start",
        flexGrow: "1",
        flexShrink: "0",
        flexBasis: "auto",

        // Overflow
        overflowX: "hidden",
        overflowY: "hidden",

        // Dimensions
        width: "100%",
        height: "auto",
        maxHeight: "none",
        minHeight: "0",
        maxWidth: "none",
        minWidth: "0",

        // Margin
        marginTop: "0px",
        marginBottom: "0px",
        marginLeft: "0px",
        marginRight: "0px",

        // Padding
        paddingTop: "0px",
        paddingBottom: "0px",
        paddingLeft: "0px",
        paddingRight: "0px",

        // Box Model
        boxSizing: "border-box",

        // Border
        borderBottomStyle: "solid",
        borderTopStyle: "solid",
        borderLeftStyle: "solid",
        borderRightStyle: "solid",

        borderBottomWidth: "0px",
        borderTopWidth: "0px",
        borderLeftWidth: "0px",
        borderRightWidth: "0px",

        borderBottomColor: "#2e2e2e",
        borderTopColor: "#2e2e2e",
        borderLeftColor: "#2e2e2e",
        borderRightColor: "#2e2e2e",

        borderTopLeftRadius: "0px / 0px",
        borderTopRightRadius: "0px / 0px",
        borderBottomLeftRadius: "0px / 0px",
        borderBottomRightRadius: "0px / 0px",

        // Background
        backgroundColor: "#fafafa",

        // Interaction
        cursor: "auto",
        pointerEvents: "auto",
        userSelect: "none"
    };

    // Merge layered styles
    Object.assign(el.style, defaultStyle, ...configs.map(c => c.style || {}));

    // Append children (Nodes or text)
    for (const child of children) {
        if (child instanceof Node) el.appendChild(child);
        else if (typeof child === 'string') el.appendChild(document.createTextNode(child));
    }

    return el;
}

function createImage(...configs) {
    // Merge all config layers (later overrides earlier)
    const merged = Object.assign({}, ...configs);

    const {
        id = alphaId(6),
        src = "https://via.placeholder.com/300",
        alt = "Default image description",
        title = "Image title",
        loading = "lazy",
        crossOrigin = "",
        fetchPriority = "auto",
        draggable = true,
        tabIndex = 0,
        style = {},
    } = merged;

    // Create the element
    const image = document.createElement("img");
    image.id = id;

    // Basic attributes
    image.src = src;
    image.alt = alt;
    image.title = title;
    image.loading = loading;
    image.crossOrigin = crossOrigin;
    image.fetchPriority = fetchPriority;
    image.draggable = draggable;
    image.tabIndex = tabIndex;

    // Default styles
    const defaultStyle = {
        width: "auto",
        height: "auto",
        maxWidth: "100%",
        maxHeight: "none",
        minWidth: "0",
        minHeight: "0",

        marginTop: "0px",
        marginBottom: "0px",
        marginLeft: "0px",
        marginRight: "0px",

        paddingTop: "0px",
        paddingBottom: "0px",
        paddingLeft: "0px",
        paddingRight: "0px",

        boxSizing: "border-box",

        borderTopStyle: "solid",
        borderBottomStyle: "solid",
        borderLeftStyle: "solid",
        borderRightStyle: "solid",
        borderTopWidth: "0px",
        borderBottomWidth: "0px",
        borderLeftWidth: "0px",
        borderRightWidth: "0px",
        borderTopColor: "#2e2e2e",
        borderBottomColor: "#2e2e2e",
        borderLeftColor: "#2e2e2e",
        borderRightColor: "#2e2e2e",
        borderTopLeftRadius: "12px / 12px",
        borderTopRightRadius: "12px / 12px",
        borderBottomLeftRadius: "12px / 12px",
        borderBottomRightRadius: "12px / 12px",

        backgroundColor: "#fafafa",

        objectFit: "cover",
        objectPosition: "center",

        opacity: "1",
        filter: "none",
        mixBlendMode: "normal",
        boxShadow: "none",
        transform: "none",
        transition: "all 0.3s ease",

        display: "inline-block",
        verticalAlign: "middle",
        float: "none",
        clear: "none",

        position: "static",
        top: "auto",
        bottom: "auto",
        left: "auto",
        right: "auto",
        zIndex: "auto",

        cursor: "pointer",
        pointerEvents: "auto",
        userSelect: "none"
    };

    // Merge layered styles (default → configs)
    Object.assign(image.style, defaultStyle, ...configs.map(c => c.style || {}));

    return image;
}

export {
    createCard,
    createDiv,
    createView,
    createImage,
    createRepeater,
    createText,
}



