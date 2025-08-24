import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import type React from "react";
import type { ReactNode } from "react";

import {
  Accordion,
  AccordionGroup,
  Button,
  Card,
  CodeBlock,
  Column,
  Feedback,
  Grid,
  Heading,
  HeadingLink,
  Icon,
  InlineCode,
  Line,
  List,
  ListItem,
  Media,
  type MediaProps,
  Row,
  SmartLink,
  Table,
  Text,
  type TextProps,
} from "@once-ui-system/core";

type CustomLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

function CustomLink({ href, children, ...props }: CustomLinkProps) {
  if (href.startsWith("/")) {
    return (
      <SmartLink href={href} {...props}>
        {children}
      </SmartLink>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function createImage({ alt, src, ...props }: MediaProps & { src: string }) {
  if (!src) {
    console.error("Media requires a valid 'src' property.");
    return null;
  }

  return (
    <Media
      marginTop="8"
      marginBottom="16"
      enlarge
      radius="m"
      border="neutral-alpha-medium"
      sizes="(max-width: 960px) 100vw, 960px"
      alt={alt}
      src={src}
      {...props}
    />
  );
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/&/g, "-and-") // Replace & with 'and'
    .replace(/[^\w-]+/g, "") // Remove all non-word characters except for -
    .replace(/--+/g, "-"); // Replace multiple - with single -
}

function createHeading(as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  const CustomHeading = ({
    children,
    ...props
  }: Omit<React.ComponentProps<typeof HeadingLink>, "as" | "id">) => {
    const slug = slugify(children as string);
    return (
      <HeadingLink
        marginTop="24"
        marginBottom="12"
        as={as}
        id={slug}
        {...props}
      >
        {children}
      </HeadingLink>
    );
  };

  CustomHeading.displayName = `${as}`;

  return CustomHeading;
}

function createParagraph({ children }: TextProps) {
  return (
    <Text
      style={{ lineHeight: "175%" }}
      variant="body-default-m"
      onBackground="neutral-medium"
      marginTop="8"
      marginBottom="12"
    >
      {children}
    </Text>
  );
}

function createInlineCode({ children }: { children: ReactNode }) {
  return <InlineCode>{children}</InlineCode>;
}

type CodeBlockProps = React.ComponentProps<"pre"> & {
  children?: ReactNode & {
    props?: {
      className?: string;
      children?: string;
    };
  };
};

function createCodeBlock(props: CodeBlockProps) {
  // For pre tags that contain code blocks
  if (props.children?.props?.className) {
    const { className, children } = props.children.props;

    // Extract language from className (format: language-xxx)
    const language = className.replace("language-", "");
    const label = language.charAt(0).toUpperCase() + language.slice(1);

    return (
      <CodeBlock
        marginTop="8"
        marginBottom="16"
        codes={[
          {
            code: children || "",
            language,
            label,
          },
        ]}
        copyButton={true}
      />
    );
  }

  // Fallback for other pre tags or empty code blocks
  return <pre {...props} />;
}

function createList({ children }: { children: ReactNode }) {
  return <List>{children}</List>;
}

function createListItem({ children }: { children: ReactNode }) {
  return (
    <ListItem marginTop="4" marginBottom="8" style={{ lineHeight: "175%" }}>
      {children}
    </ListItem>
  );
}

function createHR() {
  return (
    <Row fillWidth horizontal="center">
      <Line maxWidth="40" />
    </Row>
  );
}

// Use a more flexible type for MDX components that allows for the variety of component signatures
type MDXComponent = React.ComponentType<Record<string, unknown>>;

const components: Record<string, MDXComponent> = {
  p: createParagraph as unknown as MDXComponent,
  h1: createHeading("h1") as unknown as MDXComponent,
  h2: createHeading("h2") as unknown as MDXComponent,
  h3: createHeading("h3") as unknown as MDXComponent,
  h4: createHeading("h4") as unknown as MDXComponent,
  h5: createHeading("h5") as unknown as MDXComponent,
  h6: createHeading("h6") as unknown as MDXComponent,
  img: createImage as unknown as MDXComponent,
  a: CustomLink as unknown as MDXComponent,
  code: createInlineCode as unknown as MDXComponent,
  pre: createCodeBlock as unknown as MDXComponent,
  ol: createList as unknown as MDXComponent,
  ul: createList as unknown as MDXComponent,
  li: createListItem as unknown as MDXComponent,
  hr: createHR as unknown as MDXComponent,
  Heading: Heading as unknown as MDXComponent,
  Text: Text as unknown as MDXComponent,
  CodeBlock: CodeBlock as unknown as MDXComponent,
  InlineCode: InlineCode as unknown as MDXComponent,
  Accordion: Accordion as unknown as MDXComponent,
  AccordionGroup: AccordionGroup as unknown as MDXComponent,
  Table: Table as unknown as MDXComponent,
  Feedback: Feedback as unknown as MDXComponent,
  Button: Button as unknown as MDXComponent,
  Card: Card as unknown as MDXComponent,
  Grid: Grid as unknown as MDXComponent,
  Row: Row as unknown as MDXComponent,
  Column: Column as unknown as MDXComponent,
  Icon: Icon as unknown as MDXComponent,
  Media: Media as unknown as MDXComponent,
  SmartLink: SmartLink as unknown as MDXComponent,
};

type CustomMDXProps = MDXRemoteProps & {
  components?: typeof components;
};

export function CustomMDX(props: CustomMDXProps) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
