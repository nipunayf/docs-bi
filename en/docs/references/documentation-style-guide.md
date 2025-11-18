# Documentation Style Guide

This style guide defines the writing conventions, formatting standards, and best practices for WSO2 Integrator: BI documentation. Following these guidelines ensures consistency, clarity, and professionalism across all documentation.

## Document structure

### Page organization

Every documentation page should follow this standard structure:

- **H1 Title**: A clear, descriptive title that accurately represents the page content
- **Introduction paragraph**: A concise overview (2-3 sentences) that explains the purpose and scope of the document
- **Body sections**: Organized with hierarchical headings (H2, H3) that logically structure the content
- **Summary or conclusion**: Where appropriate, end with key takeaways or next steps

### Heading hierarchy

Use headings consistently to create a clear document structure:

- **H1 (`#`)**: Page title only - use once per page
- **H2 (`##`)**: Main sections
- **H3 (`###`)**: Subsections within H2 sections
- **H4 (`####`)**: Use sparingly, only when additional subdivision is necessary

**Example:**
```markdown
# AI Usage and Data Handling Guidelines

## Macro architecture

### Authentication

#### Social login options
```

### Section ordering

Organize content in a logical flow:

1. **Overview/Introduction**: What the feature/concept is and why it matters
2. **Prerequisites**: What users need before starting (if applicable)
3. **Core content**: Detailed information, procedures, or concepts
4. **Best practices**: Recommendations for optimal usage
5. **Summary/Reference**: Tables, quick reference, or key takeaways

## Writing style and tone

### Voice and perspective

- **Use active voice**: "The Copilot forwards data" instead of "Data is forwarded by the Copilot"
- **Address the reader directly**: Use "you" and "your" when providing instructions
- **Be concise**: Remove unnecessary words while maintaining clarity
- **Stay objective**: Present facts and recommendations without excessive enthusiasm

### Sentence structure

- **Keep sentences short**: Aim for 15-25 words per sentence
- **One idea per sentence**: Break complex ideas into multiple sentences
- **Use parallel structure**: Maintain consistent grammatical patterns in lists

**Good example:**
```markdown
- Users must log in to enable Copilot functionality.
- Social login options are supported for ease of use.
- Authentication and session management are handled by Asgardeo.
```

### Clarity and precision

- **Define technical terms**: Explain abbreviations and technical concepts on first use
- **Be specific**: Provide concrete details rather than vague descriptions
- **Avoid ambiguity**: Use clear, unambiguous language

**Example:**
Instead of: "Data is handled securely"
Write: "BI Intelligence does not store any user data locally"

## Formatting conventions

### Text emphasis

Use formatting consistently to convey meaning:

- **Bold**: For UI elements, labels, important terms, and emphasis
  - Example: "Click the **Save** button"
  - Example: "**Direct Forwarding**: BI Intelligence forwards user data directly to Anthropic"
- **Italic**: For introducing new terms or subtle emphasis (use sparingly)
- **Code formatting**: For code snippets, file names, commands, and technical values
  - Example: `ballerinax/salesforce`
  - Example: Run `mkdocs serve` to start the server

### Lists

#### Bullet lists

Use bullet lists for:
- Unordered items of equal importance
- Features or characteristics
- Options or alternatives

**Format:**
```markdown
- First item starts with capital letter
- Each item is a complete sentence or phrase
- End with periods if items are complete sentences
- No periods if items are sentence fragments
```

#### Numbered lists

Use numbered lists for:
1. Sequential steps or procedures
2. Ordered processes
3. Ranked items or priorities

**Format:**
```markdown
1. Start each step with an action verb
2. Use imperative mood for instructions
3. Include one action per step
4. End each step with a period
```

#### Nested lists

When nesting lists:
- Indent consistently (2 or 4 spaces)
- Maintain parallel structure within each level
- Limit nesting to 2-3 levels maximum

### Code blocks

Use fenced code blocks with language identifiers:

````markdown
```ballerina
public function main() {
    // Your code here
}
```
````

For inline code references:
- Use single backticks: `variable_name`
- Include file paths: `src/main/resources/config.toml`
- Show commands: `git commit -m "message"`

### Notes and callouts

Use blockquotes for important information:

```markdown
> **NOTE:**
>
> This is important information that users should be aware of.
```

**Types of callouts:**
- **NOTE**: General information worth highlighting
- **IMPORTANT**: Critical information that affects functionality
- **INFO**: Additional context or helpful details
- **Prerequisites**: Requirements before proceeding

## Visual elements

### Images

Include images to enhance understanding:

- **Use descriptive alt text**: Explain what the image shows
- **Reference base_path**: Use the `{{base_path}}` variable for proper linking
- **Provide context**: Add a brief description before or after the image
- **Specify dimensions**: Include width attribute for consistent sizing

**Format:**
```markdown
<a href="{{base_path}}/assets/img/references/ai-usage/macro-architecture.png">
  <img src="{{base_path}}/assets/img/references/ai-usage/macro-architecture.png"
       alt="AI Macro Architecture" width="70%">
</a>
```

### Diagrams

- **Architecture diagrams**: Show system components and their relationships
- **Flow diagrams**: Illustrate data flow or process sequences
- **Keep it simple**: Focus on clarity over detail

### Tables

Use tables for structured data that benefits from row-column organization:

```markdown
| Column Header 1              | Column Header 2          | Column Header 3                |
|------------------------------|--------------------------|--------------------------------|
| Data row 1, cell 1           | Data row 1, cell 2       | Data row 1, cell 3             |
| Data row 2, cell 1           | Data row 2, cell 2       | Data row 2, cell 3             |
```

**Table guidelines:**
- Include clear, descriptive headers
- Align columns consistently
- Keep cell content concise
- Use tables for comparison or reference data

## Content organization

### Information hierarchy

Present information in order of importance:

1. **Most important**: Critical information users need immediately
2. **Supporting details**: Additional context and explanations
3. **Edge cases**: Special scenarios or exceptions
4. **References**: Links to related information

### Progressive disclosure

- Start with high-level concepts
- Gradually introduce complexity
- Use sections and subsections to organize detailed information
- Link to deeper technical details rather than overwhelming with all details upfront

### Logical grouping

Group related information together:

- **By topic**: Keep all information about a specific feature together
- **By task**: Group steps that accomplish a single goal
- **By audience**: Separate beginner and advanced content when appropriate

## Terminology and naming

### Product names

Use consistent product naming:

- **WSO2 Integrator: BI** (with colon and space)
- **Ballerina** (not "Ballerina language")
- **Visual Studio Code** or **VS Code** (both acceptable)
- **Asgardeo** (WSO2's identity provider)

### Technical terms

- **Define on first use**: Explain acronyms and technical terms when first introduced
- **Use consistently**: Once a term is introduced, use it consistently throughout
- **Follow industry standards**: Use accepted technical terminology

**Examples:**
- Large Language Model (LLM)
- Application Programming Interface (API)
- OpenAPI Specification (OAS)

### Naming conventions

For technical elements:

- **Package names**: Lowercase, descriptive (e.g., `ballerinax/salesforce`)
- **File names**: Use hyphens for multi-word files (e.g., `ai-usage-and-data-handling-guidelines.md`)
- **Variable names**: Use context-appropriate conventions

## Links and references

### Internal links

Use relative paths for internal documentation links:

```markdown
[Link text](../path/to/document/)
```

For same-page anchors:
```markdown
[Link to section](#section-heading)
```

### External links

- **Use descriptive link text**: Avoid "click here" or generic text
- **Attribute sources**: Credit external policies or specifications
- **Verify links**: Ensure external links are current and functional

**Good example:**
```markdown
All operations are subject to the [Anthropic Data Usage Policy](https://privacy.anthropic.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data).
```

### Link formatting

- **Inline links**: Embed links naturally in sentences
- **Reference links**: Use for repeated URLs or to improve readability
- **Link text**: Should describe the destination, not the action

## Code examples and technical content

### Example quality

Provide code examples that are:

- **Complete**: Include all necessary imports and context
- **Correct**: Test all code examples before publishing
- **Relevant**: Directly relate to the concept being explained
- **Realistic**: Use practical, real-world scenarios

### Configuration examples

When showing configuration:

- Include all required fields
- Show default values where helpful
- Explain each configuration option
- Provide context for when to use specific configurations

### Command-line examples

Format commands consistently:

```shell
mkdocs serve
```

For commands with output:

```shell
$ python3 --version
Python 3.9.6
```

## Best practices sections

Include best practices sections to guide users toward optimal usage:

### Structure

```markdown
### Best practices

- **Category or action**: Explanation of the practice
- **Another practice**: Additional guidance
```

### Content

Best practices should:

- Be actionable and specific
- Explain the "why" behind the recommendation
- Address common pitfalls or mistakes
- Prioritize security and performance considerations

**Example:**
```markdown
### Best practices

To ensure maximum security and privacy, we recommend avoiding sending organizational-specific details such as:

- Customer personal information
- Passwords or authentication credentials
- Proprietary business data
- Sensitive internal communications
```

## Document maintenance

### Accuracy

- **Review regularly**: Keep documentation updated with product changes
- **Verify technical details**: Test procedures and code examples
- **Update version-specific content**: Note which versions features apply to

### Consistency

- **Follow this guide**: Apply these standards consistently across all documentation
- **Review peer documentation**: Maintain consistency with related documents
- **Update the style guide**: Propose changes when you identify better practices

### Version control

- **Clear commit messages**: Describe what changed and why
- **Track major updates**: Note significant content changes in documentation
- **Maintain backward compatibility**: Clearly mark deprecated features

## Quality checklist

Before publishing documentation, verify:

- [ ] Page title (H1) is clear and descriptive
- [ ] Introduction paragraph explains the purpose
- [ ] Headings follow proper hierarchy (H1 → H2 → H3)
- [ ] Writing uses active voice and direct language
- [ ] Technical terms are defined on first use
- [ ] Code examples are tested and complete
- [ ] Images include alt text and proper sizing
- [ ] Links are functional and use descriptive text
- [ ] Lists are formatted consistently
- [ ] Tables have clear headers
- [ ] Best practices section is included where appropriate
- [ ] Content is organized logically
- [ ] Grammar and spelling are correct

## Additional resources

For more information on contributing to documentation:

- [WSO2 Integrator: BI Documentation Repository](https://github.com/wso2/docs-bi)
- [Markdown Cheat Sheet](https://www.markdownguide.org/cheat-sheet/)
- [MkDocs Documentation](https://www.mkdocs.org/)

## Summary

This style guide establishes standards for creating clear, consistent, and professional documentation. By following these guidelines, contributors ensure that users can easily understand and effectively use WSO2 Integrator: BI.

Remember: Good documentation is user-focused, accurate, and accessible. When in doubt, prioritize clarity and usefulness over complexity.
