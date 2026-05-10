# Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? The concept of type narrowing.

Introduction: Any, Unknown, Type narrowing

## Why is any labeled a "type safety hole"

-> Any is indicates that it can take any type of data. so that Typescript not throw an error while the type is any type. For that reason we not face any error in typescript. So dev people find that it is a type safety hole.

## Why is unknown the safer choice for handling unpredictable data?

-> The big reason behind that unknown tell typescript that the data he received is unknown . So typescript run the code for unknown type . In unpredictable data, it tell unknown data type, not any empty type for throw a error.


## The concept of type narrowing

-> The process of a more broder type into a specific type .

## Types of type narrowing

-> typeof guards

-> Truthiness

-> Use of IN oparator for object.




## Conclusion: Any, Unknown, Type narrowing is important concept in Typescript. First 2 are type, second is narrow the type into specific type.