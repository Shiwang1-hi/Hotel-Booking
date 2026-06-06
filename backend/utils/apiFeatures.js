class APIFeatures {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  // SEARCH
 // SEARCH
search() {
  if (this.queryStr.keyword) {
    this.query = this.query.find({
      $or: [
        {
          title: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        },

        {
          location: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        },

        {
          state: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        },

        {
          description: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        },

        {
          "rooms.type": {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        },
      ],
    });
  }

  return this;
}

  // SORTING
  sort() {
    if (this.queryStr.sort) {
      const sortBy =
        this.queryStr.sort === "low"
          ? { "rooms.0.price": 1 }
          : this.queryStr.sort === "high"
          ? { "rooms.0.price": -1 }
          : { createdAt: -1 };

      this.query = this.query.sort(sortBy);
    }

    return this;
  }

  // FILTER
  filter() {
    const queryCopy = { ...this.queryStr };

    const removeFields = [
      "keyword",
      "page",
      "limit",
      "sort",
    ];

    removeFields.forEach(
      (el) => delete queryCopy[el]
    );

    if (Object.keys(queryCopy).length > 0) {
      this.query = this.query.find(queryCopy);
    }

    return this;
  }

  // PAGINATION
  paginate(resultPerPage = 10) {
    const currentPage =
      Number(this.queryStr.page) || 1;

    const skip =
      resultPerPage * (currentPage - 1);

    this.query = this.query
      .limit(resultPerPage)
      .skip(skip);

    return this;
  }
}

export default APIFeatures;