const listComponent = {
  components: {
  },
  props: {
    wideStyle: {
      type: Boolean,
      required: false,
      default: false,
    },
    // 日付（"2026" / "2023-11-26" の ISO 形式）。表示は "." 区切りにする
    date: {
      type: String,
      required: false,
      default: "",
    },
    // カンマ区切りのタグ
    tags: {
      type: String,
      required: false,
      default: "",
    },
  },
  computed: {
    tagList() {
      return this.tags.split(",").map((tag) => tag.trim()).filter(Boolean);
    },
  },
  template: `<div class="list1" data-reveal>
		<div class="list2">
		<p v-if="date || tagList.length" class="activity-meta"><time v-if="date" :datetime="date">{{ date.replaceAll('-', '.') }}</time><span v-for="tag in tagList" :key="tag" class="activity-tag">{{ tag }}</span></p>
		<h3 v-bind:class="{'h3-wide': titleStyleIsWide}"><slot name="title">(Non Title)</slot></h3>
		<div v-if="$slots.images" class="activity-media"><slot name="images"></slot></div>
		<div class="activity-copy"><slot></slot></div>
		</div>
	</div>`,
  data() {
    return {
      titleStyleIsWide: this.wideStyle,
    };
  },
};
const characterListComponent = {
  components: {
	"list-component":  listComponent,
  },
  props: {
    wideStyle: {
      type: Boolean,
      required: false,
      default: false,
    },
    smallStyle: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  template: `<div v-bind:class="{'character-list1-small': contentsStyleIsSmall, 'character-list1': !contentsStyleIsSmall}">
		<div class="character-list2">
		<h3 v-bind:class="{'h3-wide': titleStyleIsWide}"><slot name="title">(Non Title)</slot></h3><br /><p><slot></slot></p>
		</div>
	</div>`,
  data() {
    return {
      titleStyleIsWide: this.wideStyle,
      contentsStyleIsSmall: this.smallStyle,
    };
  },
};

Vue.createApp({
  components: {
	  "character-list-comp": characterListComponent,
	  "list-comp": listComponent,
  },
}).mount("#app-list-comp");
