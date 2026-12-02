
import Handlebars from "handlebars";
// Format product prices as USD currency
const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(value);
// Register the helper so it can be used in the template
Handlebars.registerHelper("formatCurrency", formatCurrency);
// Create the product card template
const productTemplate = Handlebars.compile(`
    <article class="product-card">
        <img src="{{thumbnail}}" alt="{{title}}" />
        <h2>{{title}}</h2>
        <p class="price">{{formatCurrency price}}</p>
        <p class="discount">Discount: {{discountPercentage}}%</p>
        <div class="tags">
            {{#each tags}}
                <span class="tag {{#if @first}}tag-featured{{/if}}">
                    {{this}}
                </span>
            {{/each}}
        </div>
    </article>
`);
export default productTemplate;
