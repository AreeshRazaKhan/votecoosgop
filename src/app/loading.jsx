const Loading = () => {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div
        role="status"
        aria-label="Loading"
        className="h-8 w-8 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent"
      />
    </div>
  )
}

export default Loading
